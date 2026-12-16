# framework_playwright

[English](../../../framework_playwright/README.md) · 繁體中文

產品網站共用的 Playwright 端對端（E2E）測試基礎，套件名稱為 `@frankaze/framework-playwright`。

目前只有空骨架，沒有共用 API，也沒有業務測試。共用的 fixture、page object 與工具等產品需要時才加入。

## 範圍

- 提供各產品共用的 E2E 底座；測試 runner、`playwright.config.ts` 與業務測試由產品自己擁有。
- 不放產品專屬的測試、網址、帳號或環境設定。

| 資料夾 | 用途 |
| --- | --- |
| `src/fixtures/` | 共用 Playwright fixture |
| `src/pages/` | 共用 page object |
| `src/utils/` | 共用輔助工具 |

## 依賴

| 種類 | 套件 | 原因 |
| --- | --- | --- |
| `peerDependencies` | `@playwright/test` | 版本契約：產品必須安裝同版本的 `@playwright/test`。它不會讓 `src/` 在執行期共用產品那一份，因為 `pnpm` 的 `link:` 指向本目錄，而本目錄有自己的 `node_modules/@playwright/test`；見[單一 Playwright 實例](#單一-playwright-實例) |
| `devDependencies` | `@playwright/test`（與 peer 同版）、TypeScript、`@types/node` | 只供本專案開發與型別檢查 |
| `dependencies` | 無 | |

確切版本以 `package.json` 與 `pnpm-lock.yaml` 為準。

## 以原始碼提供

`package.json` 以 `./*` 對應 `./src/*` 匯出。產品直接 import 原始碼，由 Playwright 執行產品測試時編譯，所以本專案沒有打包步驟：

```ts
import { example } from '@frankaze/framework-playwright/path/to/module.ts'
```

## 單一 Playwright 實例

每次測試執行只能載入一份 Playwright。產品連結本專案後，若又從本專案的 `node_modules` 載入第二份 `@playwright/test`，會出現 `Requiring @playwright/test second time` 並失敗。為了只保留產品那一份：

- `src/` 內的模組只用 `import type` 引用 `@playwright/test`，例如 `import type { Page } from '@playwright/test'`。
- 不可在 `src/` 寫 `import { test, expect } from '@playwright/test'` 這類執行期 import。
- `test`、`expect`、`page` 等執行期的值一律由引用方產品以參數傳入。

```ts
// framework_playwright/src/pages/home-page.ts
import type { Page } from '@playwright/test'

export async function openHome(page: Page): Promise<void> {
  await page.goto('/')
}
```

```ts
// <產品> E2E 測試
import { test, expect } from '@playwright/test'
import { openHome } from '@frankaze/framework-playwright/pages/home-page.ts'

test('首頁可以開啟', async ({ page }) => {
  await openHome(page)
  await expect(page).toHaveURL(/\/$/)
})
```

## 產品如何引用

產品以相對路徑的 `link:` 將本專案加入開發依賴，並自行安裝同版本的 `@playwright/test`：

```jsonc
// <product>/src/<product>_web/package.json
"devDependencies": {
  "@frankaze/framework-playwright": "link:../../../frontend-framework/framework_playwright",
  "@playwright/test": "<與本專案相同的版本>"
}
```

本專案不下載瀏覽器。實際要跑 E2E 前，才在引用方產品的本機執行：

```powershell
pnpm exec playwright install
```

## 環境

- Node.js 主版本固定於 `.node-version`（24），由 fnm 管理。
- pnpm 以 `corepack enable pnpm` 啟用，版本記錄於 `packageManager`（`pnpm@12.21.0`）。

## 常用指令

從本目錄執行：

| 指令 | 用途 |
| --- | --- |
| `pnpm install --frozen-lockfile` | 依鎖定檔安裝依賴 |
| `pnpm type-check` | 以 TypeScript 型別檢查 `src/` |
