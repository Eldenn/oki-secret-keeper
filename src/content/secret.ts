// Server only: the password and what it unlocks. Imported from the server function alone
// (src/server/unlock.ts), so neither value reaches the browser before the right answer.
// Both can be replaced at run time with KEEPER_PASSWORD and KEEPER_PLACE.

function env(name: string): string | undefined {
  return process.env[name]?.trim() || undefined
}

export const secret = {
  password: env('KEEPER_PASSWORD') ?? 'alohomora',
  place: env('KEEPER_PLACE') ?? 'dans mon panier, l’endroit le plus douillet de la maison.',
}
