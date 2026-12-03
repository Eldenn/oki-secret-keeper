import { content } from '@/content/fr'

/** A short animation the cat plays once. */
export type CatAction = 'wink' | 'ears' | 'tilt' | 'blep' | 'wave' | 'boop'
/** A lasting expression. */
export type CatMood = 'smug' | 'happy'

/**
 * The keeper's portrait: a pixel-art sprite. `action`, `mood` and `talk` are class names the
 * stylesheet maps to a row of the sprite sheet (src/styles/keeper.css).
 */
export function Cat({
  action,
  mood,
  talking,
}: {
  action: CatAction | null
  mood: CatMood | null
  talking: boolean
}) {
  // One animation at a time: an action first, then speech, then the mood.
  const playing = action ?? (talking ? 'talk' : mood)
  return (
    <span
      className={playing ? `cat ${playing}` : 'cat'}
      role="img"
      aria-label={content.keeper.portraitAlt}
    />
  )
}
