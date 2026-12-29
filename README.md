# MindBound 心界 — 數位邊界守護

為自己保留不被演算法打擾的節奏。**MindBound 心界** 是一款聚焦數位健康與社群界線管理的 React 前端應用程式，提供跨 App 連續瀏覽提醒、每日動態摘要過濾、大小帳隱私界線，以及可自訂並分享的社群邊界宣言卡。

---

## ✨ 主要功能

### 1. 今日防護總覽 (`WellbeingHome`)
- 顯示今日社群瀏覽時間與已過濾高刺激貼文數量。
- **跨 App 連續瀏覽守護**：可開關提醒功能並調整間隔（`20` / `30` / `45` 分鐘）。
- **預覽提醒畫面 (`BreakReminderModal`)**：模擬社群動態背景上的溫和停頓彈窗，內建 3 分鐘護眼休息倒數計時器與「稍後 10 分鐘再提醒」延後紀錄（支援 `Esc` 關閉與點擊遮罩關閉）。
- 快速切換至其他防護模組，並統計已完成休息與延後提醒次數。

### 2. 每日動態摘要與過濾 (`FeedFilter`)
- **定時摘要推播**：可開關並選擇推播時段（`08:00` / `12:30` / `20:30`）。
- **關鍵字過濾條件**：自訂「+ 想看主題」與「- 屏蔽關鍵字」標籤，新增/移除後即時更新下方的「今日精選摘要」列表。

### 3. 大小帳隱私界線 (`AccountBoundary`)
- **主小帳關聯隔離**：總開關控制是否隔離共同好友推薦、通訊錄同步與跨帳號追蹤。
- **公開主帳設定**：切換帳號可見度（公開 / 僅粉絲）與陌生私訊過濾。
- **私密小帳設定**：切換可見名單（摯友 6 人 / 僅自己）與隱藏按讚數與上線狀態。
- **夜間安靜防護**：`22:00 – 07:00` 自動隱藏已讀狀態。

### 4. 壓力檢測與邊界宣告 (`BoundaryCard` & `BoundaryShareView`)
- **今日壓力檢測**：透過滑桿評估錯失恐懼（FOMO）與即時秒回壓力（各 1–5 分），即時顯示綜合負荷指數（`2–10`）與對應建議。
- **社群邊界宣言卡**：內建 3 組預設宣言，點擊「產生並分享邊界卡」進入獨立分享頁面。
- **版型與風格切換**：支援 **限動 9:16** / **貼文 1:1** 與 **晨霧綠** / **靜謐白**。
- **多元分享方式**：
  - 使用 HTML5 Canvas 匯出高解析度 PNG（`1080×1920` 或 `1080×1080`）。
  - 呼叫原生 Web Share API（不支援時自動複製宣言與連結）。
  - 複製專屬深層連結。

### 5. 狀態持久化與深層連結
- 所有設定與計數皆自動保存於瀏覽器 `localStorage`（鍵值：`mindbound_state_v1`）。
- 支援 URL 查詢參數直接進入指定畫面：
  - `?screen=digest`：每日動態摘要與過濾
  - `?screen=boundary`：大小帳隱私界線
  - `?screen=declaration`：壓力檢測與邊界宣告
  - `?screen=share&quote=你的宣言文字`：直接開啟分享邊界卡畫面
  - `?screen=break&minutes=45`：直接開啟連續瀏覽提醒彈窗（`20` / `30` / `45`）

---

## 🛠 技術棧

- **框架**：React 19 + TypeScript
- **建置工具**：Vite 8
- **樣式系統**：Tailwind CSS v4 (`@tailwindcss/vite`)
- **圖示**：Lucide React
- **自動化部署**：GitHub Actions → GitHub Pages

---

## 📁 專案結構

```text
mindbound-app/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages 自動部署工作流程
├── design/                     # 原始 UI 設計參考稿 (HTML)
├── src/
│   ├── components/             # 頁面與共用 UI 元件
│   │   ├── AccountBoundary.tsx
│   │   ├── AppShell.tsx
│   │   ├── BoundaryCard.tsx
│   │   ├── BoundaryShareView.tsx
│   │   ├── BreakReminderModal.tsx
│   │   ├── FeedFilter.tsx
│   │   ├── ToggleSwitch.tsx
│   │   └── WellbeingHome.tsx
│   ├── data/
│   │   └── initialData.ts      # 預設狀態、摘要資料、宣言範本與個人檔案
│   ├── hooks/
│   │   └── useMindBoundState.ts # localStorage 狀態管理 Hook
│   ├── App.tsx                 # 主應用程式與深層連結解析
│   ├── index.css               # Tailwind CSS 主題設計 Token 與動畫
│   ├── main.tsx                # 進入點
│   └── types.ts                # TypeScript 型別定義
├── .env.example                # 環境變數範本
├── .gitignore                  # Git 忽略規則
├── index.html                  # HTML 入口檔案
├── package.json                # 套件與指令設定
├── tsconfig.json               # TypeScript 設定
└── vite.config.ts              # Vite 設定（含 GitHub Pages base 路徑）
```

---

## 🚀 本機開發與啟動

### 前置需求
- Node.js `>= 22`（建議使用 LTS 版本）
- npm `>= 10`

### 1. 安裝套件

```bash
npm install
```

### 2. 啟動開發伺服器

```bash
npm run dev
```

啟動後預設可在瀏覽器開啟：<http://localhost:3000/mindbound-app/>

### 3. 常用指令

| 指令 | 說明 |
| :--- | :--- |
| `npm run dev` | 啟動 Vite 開發伺服器（port `3000`，監聽 `0.0.0.0`） |
| `npm run lint` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run build` | 打包生產環境靜態檔案至 `dist/` |
| `npm run preview` | 本機預覽 `dist/` 打包結果 |
| `npm run clean` | 跨平台刪除 `dist/` 建置輸出目錄 |

---

## 🔒 環境變數與 `.gitignore`

- 本專案目前為純前端應用，無需額外環境變數即可本機執行與部署。
- 若未來有串接外部 API 的需求，請複製 `.env.example` 為 `.env` 並填入機密金鑰。
- `.gitignore` 已排除：
  - 依賴目錄：`node_modules/`
  - 建置輸出：`dist/`、`dist-ssr/`、`build/`
  - 日誌檔案：`logs/`、`*.log`、`npm-debug.log*`、`yarn-debug.log*`、`pnpm-debug.log*`
  - 環境變數：`.env`、`.env.*`（保留 `!.env.example` 範本）
  - 快取、測試覆蓋率與編輯器／系統暫存檔（`coverage/`、`.vite/`、`.DS_Store`、`Thumbs.db`、`.vscode/` 等）

---

## 🌐 部署至 GitHub Pages

本專案已透過 GitHub Actions 設定自動建置與部署：

1. **`vite.config.ts` 路徑設定**
   - `base` 已設為 `'/mindbound-app/'`，完全對應 GitHub 倉庫名稱 `mindbound-app`（區分大小寫）。
   - 部署後網址：`https://larrylai99.github.io/mindbound-app/`
2. **工作流程（`.github/workflows/deploy.yml`）**
   - 當程式碼推送至 `main` 分支（或手動觸發 `workflow_dispatch`）時自動執行：
     1. `npm ci` 安裝依賴
     2. `npm run lint` 執行 TypeScript 型別檢查
     3. `npm run build` 產生 `dist/`
     4. 上傳 artifact 並透過 `actions/deploy-pages@v4` 部署至 GitHub Pages
3. **GitHub 倉庫一次性設定**
   - 前往 GitHub 倉庫的 **Settings → Pages**
   - 在 **Build and deployment → Source** 下拉選單選擇 **GitHub Actions**
   - 推送變更（含 `package-lock.json`）至 `main` 分支後，即可於 **Actions** 分頁檢視部署狀態。

---

## 📝 備註

- 已移除原始範本中前端未使用的後端／AI 套件（如 `@google/genai`、`express`、`dotenv`、`tsx`、`autoprefixer`、`esbuild`），以維持輕量且適合 GitHub Pages 靜態託管的依賴結構。
