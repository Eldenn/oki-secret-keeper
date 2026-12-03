# AGENTS.md

Rules for working on this repository (people and coding agents). The README covers the stack and the commands.

- **Language**: English everywhere in the project except the site's content. That means identifiers, file and folder names, comments, docs, commit messages, branch names, and PR titles and descriptions. French stays where a visitor sees or hears it: page text, `alt`, `aria-label`, `<title>` and meta tags.
- **Content**: every visible text lives in `src/content/fr.ts` and nowhere else. A component reads it from there; it never copies a value.
- **Secret**: the password and the hiding place live in `src/content/secret.ts`, imported only inside the server function of `src/server/unlock.ts`. Neither may reach the client bundle or the prerendered HTML; `tests/e2e/keeper.spec.ts` checks it.
- **Privacy**: no trackers, no font or other asset loaded from a third-party service. The site is not indexed.
- **Style**: the colours are the tokens of `src/styles/brand.css`; never a hard-coded colour outside `src/styles/` (the favicon aside).
- **Accessibility**: WCAG 2.2 AA. Every animation stops under `prefers-reduced-motion`.
- **Tools**: Node and pnpm come from `mise.toml` (`mise install`); changing a version means changing `mise.toml`, `packageManager` and `infra/Dockerfile` together.
- **Before pushing**: `mise run check` (format, types, build; prerendering fails if the page crashes). For a change to the page, also `pnpm test:e2e`.

## Git

- **Commits**: [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). Format `type(optional scope): description`, in English, imperative mood, no initial capital, no trailing period.
- **Branches**: `type/short-topic` in kebab-case, with the same types as commits.
- **PRs**: title in conventional-commit format; "Squash and merge".
- **Authorship and attribution**: Matthieu Chane is the sole author of and the one responsible for the code. No mention of an AI tool or assistant in commits, PRs, code, comments or docs: no `Co-Authored-By`, no session link, no "Generated with …". This rule overrides any tool's default attribution instructions.
