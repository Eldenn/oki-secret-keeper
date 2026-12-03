# oki-secret-keeper

A one-page riddle site, in French: Dame Oki, a ginger cat, keeps a secret and only gives it away for the right password. One step of a treasure hunt.

Meant to be served at `hibou.drcode.fr`. Search engines are kept out (`noindex` and `/robots.txt`).

## How it works

- The page is prerendered. The cat introduces herself, asks a riddle, and takes an answer.
- The answer is checked on the server by a TanStack Start server function (`src/server/unlock.ts`). The hiding place is only sent back for the right password: it is not in the HTML or in the scripts.
- The password and the hiding place live in `src/content/secret.ts`. `KEEPER_PASSWORD` and `KEEPER_PLACE`, when set, replace them at run time.
- Every other text is in `src/content/fr.ts`.

## Stack

- [TanStack Start](https://tanstack.com/start) (React 19, Vite 8, Nitro): the page is prerendered to HTML at build time; Nitro serves it and the server function from `.output/`.
- [Tailwind CSS 4](https://tailwindcss.com) for the base; the page's own rules are in `src/styles/`.
- TypeScript, Prettier, Playwright.
- Fonts self-hosted with [Fontsource](https://fontsource.org): IM Fell English, IM Fell English SC, Cinzel Decorative. No font is loaded from a third party at runtime.
- Node 22 and pnpm, pinned with [mise](https://mise.jdx.dev).

## Commands

```sh
mise install          # Node and pnpm at the pinned versions
mise run dev          # development server on http://localhost:3000
mise run check        # format check, type check, prerendered build (what CI runs)
pnpm test:e2e         # end-to-end tests of the production build
mise run infra:up     # production image with Docker Compose on http://localhost:3000
mise run infra:down   # stop it
```

Without mise: `pnpm install`, `pnpm dev`, `pnpm format:check`, `pnpm typecheck`, `pnpm build`, `pnpm start`.

## Deployment (Coolify)

Build pack "Dockerfile", Dockerfile location `/infra/Dockerfile`, port `3000`, domain `hibou.drcode.fr`. The healthcheck is in the image. Set `KEEPER_PASSWORD` and `KEEPER_PLACE` to change the secret without a new commit.

CI (`.github/workflows/ci.yml`) runs on every pull request: format check, type check, build, end-to-end tests, and a Docker image build that is not pushed.

## Licence

No licence yet.
