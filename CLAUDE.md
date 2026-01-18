# CLAUDE.md - Developer Guide

## 環境設置
- Node.js Environment
- Package Manager: npm

## 常用指令
- **啟動開發伺服器**: `npm run dev`
- **建置生產版本**: `npm run build`
- **預覽生產版本**: `npm run preview`
- **執行測試**: `npm test` or `npm run test`
- **執行 Vitest UI**: `npm run test:ui`
- **Linter**: `npm run lint`

## 專案結構 (React + Vite)
- `src/`
  - `components/`: UI 組件
  - `store/`: Zustand 狀態管理
  - `types/`: TypeScript 定義
  - `styles/`: CSS 檔案 (Vanilla CSS)
  - `utils/`: 工具函式
  - `App.tsx`: 主應用入口
  - `main.tsx`: 渲染入口

## 程式碼風格
- 遵循 S.O.L.I.D 原則
- 使用 TypeScript 強型別
- 註解使用繁體中文
- 組件命名採用 PascalCase，檔案命名採用 kebab-case 或 PascalCase (React Component)
