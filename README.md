# coreui

CoreUI components and their documentation, in one pnpm workspace run with [Turborepo](https://turborepo.com).

## Layout

| Path         | What it holds                                                                        |
| ------------ | ------------------------------------------------------------------------------------ |
| `apps/docs`  | The documentation site: Next.js with [Fumadocs](https://fumadocs.dev), statically exported. |
| `packages/*` | Shared packages, split out of the docs app step by step.                             |

## Commands

Run these from the repository root. Turborepo runs each one in every package that has it.

```bash
pnpm install       # install the whole workspace
pnpm dev           # start the docs site at http://localhost:3000
pnpm build         # build the static site into apps/docs/out
pnpm test          # run the tests
pnpm lint          # lint with oxlint
pnpm types:check   # type-check
```

To run a command in one package only, filter by its name, for example `pnpm --filter @coreui/docs dev`.

## Docs app

Inside `apps/docs`:

- `lib/source.ts`: the content source adapter. Fumadocs' [`loader()`](https://fumadocs.dev/docs/headless/source-api) gives access to the content.
- `lib/layout.shared.tsx`: options shared by the layouts.
- `content/docs`: the v1 and v2 documentation pages, in MDX.

| Route                     | Description                         |
| ------------------------- | ----------------------------------- |
| `app/(home)`              | The landing page and other pages.   |
| `app/docs`                | The documentation layout and pages. |
| `app/api/search/route.ts` | The search route handler.           |
