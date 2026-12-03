import { content } from '@/content/fr'
import { seededRandom } from '@/lib/motion'

const random = seededRandom(1203)
const round = (value: number) => Math.round(value * 100) / 100

// Fixed at module load, from a seed: the prerendered HTML and the browser agree.
const STARS = Array.from({ length: 90 }, () => {
  const size = round(1 + random() * 2)
  return {
    left: `${round(random() * 100)}%`,
    top: `${round(random() * 100)}%`,
    width: `${size}px`,
    height: `${size}px`,
    animationDelay: `-${round(random() * 4)}s`,
  }
})

const CANDLES = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'] as const

/** The night sky behind the whole page. */
export function Stars() {
  return (
    <div className="stars" aria-hidden="true">
      {STARS.map((style, index) => (
        <div key={index} className="star" style={style} />
      ))}
    </div>
  )
}

/** The floating candles and the title they light. */
export function Sky() {
  return (
    <header className="sky">
      {CANDLES.map((candle) => (
        <div key={candle} className={`candle ${candle}`} aria-hidden="true" />
      ))}
      <h1>{content.title}</h1>
      <div className="sub">{content.subtitle}</div>
    </header>
  )
}
