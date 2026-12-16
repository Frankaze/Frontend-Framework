# framework_playwright

English · [繁體中文](../docs/readme/framework_playwright/README.zh-TW.md)

Shared Playwright end-to-end (E2E) test foundations for product web projects.
The package name is `@frankaze/framework-playwright`.

The project currently contains only an empty skeleton: there are no shared
APIs and no business tests. Shared fixtures, page objects, and utilities are
added when a product needs them.

## Scope

- Provides a shared E2E base that each product builds on. The product owns the
  test runner, `playwright.config.ts`, and its business tests.
- Contains no product-specific tests, URLs, accounts, or environment settings.

| Folder | Purpose |
| --- | --- |
| `src/fixtures/` | Shared Playwright fixtures |
| `src/pages/` | Shared page objects |
| `src/utils/` | Shared helpers |

## Dependencies

| Kind | Packages | Reason |
| --- | --- | --- |
| `peerDependencies` | `@playwright/test` | Version contract: the product must install the same version of `@playwright/test`. It does not make `src/` share the product's copy at run time, because `pnpm` `link:` points to this directory, which has its own `node_modules/@playwright/test`; see [Single Playwright instance](#single-playwright-instance) |
| `devDependencies` | `@playwright/test` (same version as the peer), TypeScript, `@types/node` | Development and type checking of this project only |
| `dependencies` | None | |

Exact versions are recorded in `package.json` and `pnpm-lock.yaml`.

## Source distribution

`package.json` exports `./*` from `./src/*`. Products import source files
directly, and Playwright compiles them when it runs the product's tests, so
this project has no build step:

```ts
import { example } from '@frankaze/framework-playwright/path/to/module.ts'
```

## Single Playwright instance

Playwright must be loaded only once per test run. A product that links this
project and loads a second `@playwright/test` from this project's
`node_modules` fails with `Requiring @playwright/test second time`. To keep
only the product's copy:

- Modules in `src/` reference `@playwright/test` only with `import type`, for
  example `import type { Page } from '@playwright/test'`.
- Do not write run-time imports such as
  `import { test, expect } from '@playwright/test'` in `src/`.
- Run-time values such as `test`, `expect`, and `page` always come from the
  consuming product, which passes them in as arguments.

```ts
// framework_playwright/src/pages/home-page.ts
import type { Page } from '@playwright/test'

export async function openHome(page: Page): Promise<void> {
  await page.goto('/')
}
```

```ts
// <product> E2E test
import { test, expect } from '@playwright/test'
import { openHome } from '@frankaze/framework-playwright/pages/home-page.ts'

test('home page opens', async ({ page }) => {
  await openHome(page)
  await expect(page).toHaveURL(/\/$/)
})
```

## Consuming from products

Products add this project as a development dependency through a relative
`link:` path, together with their own `@playwright/test` at the same version:

```jsonc
// <product>/src/<product>_web/package.json
"devDependencies": {
  "@frankaze/framework-playwright": "link:../../../frontend-framework/framework_playwright",
  "@playwright/test": "<same version as this project>"
}
```

Browsers are not downloaded by this project. Run the following on the
consuming product's machine only when you are about to run E2E tests there:

```powershell
pnpm exec playwright install
```

## Environment

- Node.js major version is fixed in `.node-version` (24) and managed by fnm.
- pnpm is enabled with `corepack enable pnpm`; the version is recorded in
  `packageManager` (`pnpm@12.21.0`).

## Commands

Run from this directory:

| Command | Purpose |
| --- | --- |
| `pnpm install --frozen-lockfile` | Install dependencies from the lockfile |
| `pnpm type-check` | Type-check `src/` with TypeScript |
