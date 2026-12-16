# Frontend Framework

[English](../../README.md) · 繁體中文

[文件索引](docs/README.zh-TW.md)

由 Frankaze 維護，提供 Frankaze 各產品共用的前端基礎元件。需要 Node.js 24，以及透過 corepack 啟用的 pnpm。

| 專案 | 共用功能 |
| --- | --- |
| [framework_vue](framework_vue/README.zh-TW.md) | 產品網站共用的 Vue 3 基礎，不綁定任何 UI 元件庫 |
| [framework_playwright](framework_playwright/README.zh-TW.md) | 產品網站共用的 Playwright 端對端測試基礎 |

## 方案與專案

這個儲存庫是一個方案。根目錄下的每個資料夾都是一個專案，各自有 `package.json`、`pnpm-lock.yaml` 與 `.node-version`。專案以所依賴的技術命名，例如 `framework_vue`。其他技術的專案（例如 React Native 或 Flutter）等產品需要時才加入。

這個儲存庫未採用 pnpm workspace。請在要開發的專案目錄執行 pnpm 指令：

```powershell
cd framework_vue
pnpm install --frozen-lockfile
```

## 產品如何引用

產品以相對路徑的 `link:` 引用專案，每次都編譯目前的原始碼，不發佈到套件庫：

```jsonc
// <product>/src/<product>_web/package.json
"dependencies": {
  "@frankaze/framework-vue": "link:../../../frontend-framework/framework_vue"
}
```

每台電腦都要把這個儲存庫放在產品儲存庫旁邊，相對路徑才能對應。
