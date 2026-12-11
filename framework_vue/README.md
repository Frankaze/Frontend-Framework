# framework_vue

English · [繁體中文](../docs/readme/framework_vue/README.zh-TW.md)

Vue 3 foundations shared by product web projects. The package name is
`@frankaze/framework-vue`.

The project currently contains only an empty playground. Shared code is added
when a product needs it.

## Scope

- Depends only on Vue. It does not include a UI component library, so each
  product chooses its own (for example Naive UI). Shared wrappers for a
  specific component library belong in a separate project.
- Contains no product-specific code, routes, stores, or environment settings.

## Dependencies

| Kind | Packages | Reason |
| --- | --- | --- |
| `peerDependencies` | `vue` | The product provides Vue so a page loads only one copy; two copies break reactivity and `provide`/`inject` |
| `devDependencies` | `vue`, TypeScript, vue-tsc, Vite, Vitest, Vue Test Utils, jsdom, ESLint, Oxlint, Prettier | Development, type checking, and tests of this project only |
| `dependencies` | None | |

Exact versions are recorded in `package.json` and `pnpm-lock.yaml`.

## Source distribution

`package.json` exports `./*` from `./src/*`. Products import source files
directly and compile them with their own Vite, so this project has no library
build step:

```ts
import { Example } from '@frankaze/framework-vue/path/to/module'
```

Use relative imports inside this project. The `@` alias is intentionally not
configured: in a product build, `@` resolves to the product's `src`, not this
project's.

## Playground

`index.html`, `src/main.ts`, and `src/App.vue` form a local playground for
previewing components with `pnpm dev`. Products do not use these files.

## Environment

- Node.js major version is fixed in `.node-version` (24) and managed by fnm.
- pnpm is enabled with `corepack enable pnpm`; the version is recorded in
  `packageManager`.

## Commands

Run from this directory:

| Command | Purpose |
| --- | --- |
| `pnpm install --frozen-lockfile` | Install dependencies from the lockfile |
| `pnpm dev` | Start the playground |
| `pnpm build` | Type-check and build the playground |
| `pnpm test:unit` | Run Vitest unit tests |
| `pnpm lint` | Run Oxlint and ESLint with automatic fixes |
| `pnpm format` | Format `src/` with Prettier |
