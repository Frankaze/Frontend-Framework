# Frontend Framework

English · [繁體中文](docs/readme/README.zh-TW.md)

[Documentation index](docs/README.md)

Reusable frontend foundations for Frankaze's products. Maintained by Frankaze.
Requires Node.js 24 and pnpm (enabled through corepack).

| Project | Shared functionality |
| --- | --- |
| [framework_vue](framework_vue/README.md) | Vue 3 foundations shared by product web projects; independent of any UI component library |
| [framework_playwright](framework_playwright/README.md) | Playwright end-to-end test foundations shared by product web projects |

## Solution and projects

This repository is one solution. Each folder at the root is a project with its
own `package.json`, `pnpm-lock.yaml`, and `.node-version`. Projects are named
after the technology they depend on, for example `framework_vue`. Projects for
other technologies (for example React Native or Flutter) are added only when a
product needs them.

This repository is not a pnpm workspace. Run pnpm commands from the project
directory you want to develop:

```powershell
cd framework_vue
pnpm install --frozen-lockfile
```

## Consuming from products

Products reference a project through a relative `link:` path, so they always
compile the current source; nothing is published to a registry:

```jsonc
// <product>/src/<product>_web/package.json
"dependencies": {
  "@frankaze/framework-vue": "link:../../../frontend-framework/framework_vue"
}
```

Keep this repository next to the product repositories on every machine so the
relative path resolves.
