import * as React from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

/** True when the visitor asked for less motion. False on the server and before hydration. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    const media = window.matchMedia(QUERY)
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return reduced
}

/**
 * The text, revealed one character at a time. With reduced motion, or on the server, the whole
 * text at once. A new text starts over.
 */
export function useTypewriter(text: string, msPerChar: number, enabled = true): string {
  const reduced = useReducedMotion()
  const [length, setLength] = React.useState(text.length)

  React.useEffect(() => {
    if (reduced || !enabled) {
      setLength(text.length)
      return
    }
    setLength(0)
    let shown = 0
    const timer = window.setInterval(() => {
      shown += 1
      setLength(shown)
      if (shown >= text.length) window.clearInterval(timer)
    }, msPerChar)
    return () => window.clearInterval(timer)
  }, [text, msPerChar, reduced, enabled])

  return text.slice(0, length)
}

/** A small seeded generator (mulberry32): the same stars on the server and in the browser. */
export function seededRandom(seed: number): () => number {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
