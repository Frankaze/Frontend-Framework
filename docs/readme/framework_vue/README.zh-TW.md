# framework_vue

[English](../../../framework_vue/README.md) · 繁體中文

產品網站共用的 Vue 3 基礎，套件名稱為 `@frankaze/framework-vue`。

目前只有空的 playground，共用程式等產品需要時才加入。

## 範圍

- 只依賴 Vue，不包含 UI 元件庫，由各產品自行選擇（例如 Naive UI）。針對特定元件庫的共用包裝放在另一個專案。
- 不放產品專屬的程式、路由、store 或環境設定。

## 依賴

| 種類 | 套件 | 原因 |
| --- | --- | --- |
| `peerDependencies` | `vue` | 由產品提供 Vue，讓頁面只載入一份；兩份 Vue 會造成響應式與 `provide`／`inject` 失效 |
| `devDependencies` | `vue`、TypeScript、vue-tsc、Vite、Vitest、Vue Test Utils、jsdom、ESLint、Oxlint、Prettier | 只供本專案開發、型別檢查與測試 |
| `dependencies` | 無 | |

確切版本以 `package.json` 與 `pnpm-lock.yaml` 為準。

## 以原始碼提供

`package.json` 以 `./*` 對應 `./src/*` 匯出。產品直接 import 原始碼，由產品自己的 Vite 編譯，所以本專案沒有套件打包步驟：

```ts
import { Example } from '@frankaze/framework-vue/path/to/module'
```

專案內一律使用相對路徑 import。刻意不設定 `@` 別名：在產品打包時，`@` 會指向產品的 `src`，而不是本專案。

## Playground

`index.html`、`src/main.ts` 與 `src/App.vue` 組成本機 playground，用 `pnpm dev` 預覽元件；產品不使用這些檔案。

## 環境

- Node.js 主版本固定於 `.node-version`（24），由 fnm 管理。
- pnpm 以 `corepack enable pnpm` 啟用，版本記錄於 `packageManager`。

## 常用指令

從本目錄執行：

| 指令 | 用途 |
| --- | --- |
| `pnpm install --frozen-lockfile` | 依鎖定檔安裝依賴 |
| `pnpm dev` | 啟動 playground |
| `pnpm build` | 型別檢查並打包 playground |
| `pnpm test:unit` | 執行 Vitest 單元測試 |
| `pnpm lint` | 執行 Oxlint 與 ESLint，並自動修正 |
| `pnpm format` | 以 Prettier 格式化 `src/` |
