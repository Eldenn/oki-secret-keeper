import * as React from 'react'

import { Cat, type CatAction, type CatMood } from '@/components/keeper/cat'
import { Corners, Divider, Heart, Quill, WaxSeal } from '@/components/keeper/ornaments'
import { Sky, Stars } from '@/components/keeper/sky'
import { content } from '@/content/fr'
import { useReducedMotion, useTypewriter } from '@/lib/motion'
import { unlock } from '@/server/unlock'

type Phase = 'intro' | 'riddle' | 'won'
type Speech = { text: string; riddle: boolean }
type Particle = { id: number; style: React.CSSProperties }

const IDLE_ACTIONS: readonly [CatAction, number][] = [
  ['wink', 800],
  ['ears', 1100],
  ['tilt', 1400],
  ['blep', 1400],
  ['wave', 1800],
]
const SPARKS = 34
const riddle: Speech = { text: content.riddle, riddle: true }
const say = (text: string): Speech => ({ text, riddle: false })

/** The whole page: the sky, the parchment, the cat and her riddle. */
export function Keeper() {
  const reduced = useReducedMotion()
  const [phase, setPhase] = React.useState<Phase>('intro')
  const [step, setStep] = React.useState(0)
  const [speech, setSpeech] = React.useState<Speech>(say(content.intro[0]))
  const [answer, setAnswer] = React.useState('')
  const [tries, setTries] = React.useState(0)
  const [pending, setPending] = React.useState(false)
  const [place, setPlace] = React.useState<string | null>(null)
  const [action, setAction] = React.useState<CatAction | null>(null)
  const [mood, setMood] = React.useState<CatMood | null>(null)
  const [shake, setShake] = React.useState(0)
  const [hearts, setHearts] = React.useState<Particle[]>([])
  const [sparks, setSparks] = React.useState<Particle[]>([])
  const pets = React.useRef(0)
  const nextId = React.useRef(0)
  const busy = React.useRef(false)
  const later = useTimeouts()
  const revealRef = React.useRef<HTMLDivElement>(null)

  // The first speech is prerendered whole; typing starts with the first change.
  const [typing, setTyping] = React.useState(false)
  const shown = useTypewriter(speech.text, 22, typing)
  const shownPlace = useTypewriter(place ?? '', 60, place !== null)

  const talk = React.useCallback((next: Speech) => {
    setTyping(true)
    setSpeech(next)
  }, [])

  const play = React.useCallback(
    (name: CatAction, ms: number) => {
      if (busy.current || reduced) return
      busy.current = true
      setAction(name)
      later(() => {
        setAction(null)
        busy.current = false
      }, ms)
    },
    [later, reduced],
  )

  // Now and then, a small animation of her own.
  React.useEffect(() => {
    if (reduced || phase === 'won') return
    let timer = 0
    const idle = () => {
      const pick = IDLE_ACTIONS[Math.floor(Math.random() * IDLE_ACTIONS.length)]
      if (pick) play(pick[0], pick[1])
      timer = window.setTimeout(idle, 3800 + Math.random() * 3600)
    }
    timer = window.setTimeout(idle, 2600)
    return () => window.clearTimeout(timer)
  }, [phase, play, reduced])

  const addHearts = (count: number) => {
    if (reduced) return
    const fresh: Particle[] = Array.from({ length: count }, (_, index) => ({
      id: (nextId.current += 1),
      style: {
        left: `${15 + Math.random() * 70}%`,
        '--hx': `${Math.random() * 60 - 30}px`,
        animationDelay: `${index * 0.22}s`,
      } as React.CSSProperties,
    }))
    setHearts((current) => [...current, ...fresh])
    later(
      () => setHearts((current) => current.filter((heart) => !fresh.includes(heart))),
      3800 + count * 220,
    )
  }

  const addSparks = () => {
    if (reduced) return
    setSparks(
      Array.from({ length: SPARKS }, () => {
        const angle = Math.random() * Math.PI * 2
        const distance = 70 + Math.random() * 170
        return {
          id: (nextId.current += 1),
          style: {
            '--dx': `${Math.cos(angle) * distance}px`,
            '--dy': `${Math.sin(angle) * distance}px`,
            animationDelay: `${Math.random() * 0.35}s`,
          } as React.CSSProperties,
        }
      }),
    )
    later(() => setSparks([]), 2400)
  }

  const pet = () => {
    pets.current += 1
    addHearts(1)
    play('boop', 900)
    if (pets.current % 5 !== 0 || phase !== 'intro') return
    const meow = content.pets[(pets.current / 5 - 1) % content.pets.length]
    const back = content.intro[step]
    if (!meow || !back) return
    talk(say(meow))
    later(() => talk(say(back)), 1500)
  }

  const advance = () => {
    const line = content.intro[step + 1]
    if (line) {
      setStep(step + 1)
      talk(say(line))
    } else {
      setPhase('riddle')
      talk(riddle)
    }
  }

  const repeatRiddle = () =>
    later(
      () => setPhase((current) => (current === 'riddle' ? (talk(riddle), current) : current)),
      4500,
    )

  const submit = async () => {
    if (pending || phase !== 'riddle') return
    setPending(true)
    try {
      const result = await unlock({ data: answer })
      if (result.ok) {
        setPhase('won')
        setMood('happy')
        setAction(null)
        addHearts(6)
        talk(say(content.win))
        later(() => {
          revealRef.current?.scrollIntoView({
            behavior: reduced ? 'auto' : 'smooth',
            block: 'center',
          })
        }, 50)
        later(() => {
          addSparks()
          setPlace(result.place)
        }, 900)
      } else {
        const line = content.wrong[Math.min(tries, content.wrong.length - 1)] ?? ''
        talk(say(`${line}\n\n${content.wrongSuffix}`))
        setTries(tries + 1)
        setAnswer('')
        setShake((count) => count + 1)
        setMood('smug')
        later(() => setMood((current) => (current === 'smug' ? null : current)), 4200)
        repeatRiddle()
      }
    } catch {
      talk(say(content.failed))
      repeatRiddle()
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <Stars />
      <div className="wrap">
        <Sky />
        <div className="rod" aria-hidden="true" />
        <main className="scroll">
          <Corners />
          <div className="inner">
            <button
              type="button"
              className="portrait-button"
              aria-label={content.keeper.petLabel}
              onClick={pet}
            >
              <span className="portrait">
                <span className="portrait-in">
                  <Cat
                    action={action}
                    mood={mood}
                    talking={typing && shown.length < speech.text.length}
                  />
                </span>
              </span>
              {hearts.map((heart) => (
                <Heart key={heart.id} style={heart.style} />
              ))}
            </button>
            <div className="plaque">{content.keeper.name}</div>

            <div className={speech.riddle ? 'bubble riddle' : 'bubble'}>
              {/* Hidden copies size the bubble: every line of the introduction, so the button
                  below stays put from one line to the next. */}
              {(phase === 'intro' ? content.intro : [speech.text]).map((line) => (
                <span key={line} className="sizer" aria-hidden="true">
                  {line}
                </span>
              ))}
              <span aria-hidden="true">{shown}</span>
              {/* Read aloud whole, not letter by letter. */}
              <span className="sr-only" aria-live="polite">
                {speech.text}
              </span>
            </div>

            {phase === 'intro' && (
              <button type="button" onClick={advance}>
                {content.next}
              </button>
            )}

            {phase === 'riddle' && (
              <div className="answer">
                <label htmlFor="answer">
                  <Quill />
                  {content.answer.label}
                </label>
                <input
                  // A new key replays the shake on every wrong answer.
                  key={shake}
                  id="answer"
                  className={shake > 0 ? 'no' : undefined}
                  type="text"
                  value={answer}
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  autoFocus={shake > 0}
                  onChange={(event) => setAnswer(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key !== 'Enter') return
                    event.preventDefault()
                    void submit()
                  }}
                />
                <button type="button" disabled={pending} onClick={() => void submit()}>
                  {content.answer.submit}
                </button>
              </div>
            )}

            {phase === 'won' && (
              <div className="reveal" ref={revealRef}>
                <WaxSeal />
                {sparks.map((spark) => (
                  <span key={spark.id} className="spark" style={spark.style} />
                ))}
                <div className="k">{content.reveal.heading}</div>
                <div className="v" data-testid="place">
                  {shownPlace}
                </div>
              </div>
            )}

            <Divider />
          </div>
        </main>
        <div className="rod" aria-hidden="true" />
      </div>
    </>
  )
}

/** `setTimeout` whose pending calls are dropped when the component unmounts. */
function useTimeouts() {
  const timers = React.useRef(new Set<number>())
  React.useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((timer) => window.clearTimeout(timer))
  }, [])
  return React.useCallback((run: () => void, ms: number) => {
    const timer = window.setTimeout(() => {
      timers.current.delete(timer)
      run()
    }, ms)
    timers.current.add(timer)
  }, [])
}
