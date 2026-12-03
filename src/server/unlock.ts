import { createServerFn } from '@tanstack/react-start'

export type UnlockResult = { ok: true; place: string } | { ok: false }

/** Letters only, lower case, without accents: "  Alohomora ! " and "alohomora" are the same answer. */
export function normalize(answer: string): string {
  return answer
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z]/g, '')
    .toLowerCase()
}

/**
 * Checks the password on the server and, only when it is right, returns the hiding place.
 * The secret is imported inside the handler, which the client bundle does not carry.
 */
export const unlock = createServerFn({ method: 'POST' })
  .validator((input: unknown): string => {
    if (typeof input !== 'string') throw new Error('The answer must be a string.')
    return input.slice(0, 100)
  })
  .handler(async ({ data }): Promise<UnlockResult> => {
    const { secret } = await import('@/content/secret')
    return normalize(data) === normalize(secret.password)
      ? { ok: true, place: secret.place }
      : { ok: false }
  })
