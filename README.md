# 2027 沖繩親子自駕 PWA（GitHub Pages + Firebase）

此專案為可安全部署於 **公開（Public）GitHub Pages** 的旅遊 PWA，透過 **Firebase Authentication（Google 登入）** 與 **Cloud Firestore** 管理憑證與行程資料，並於登入後自動啟用 **IndexedDB 離線持久化快取**。

## 安全設計原則
- 公開前端程式碼（`index.html`、`firebase-config.js`、`sw.js`）**不含任何訂單編號、飯店密碼、姓名、電話、地址或白名單 Email**。
- 未登入時僅顯示 Google 登入畫面，不渲染任何旅遊憑證、行程、待買或記帳資料。
- 存取白名單完全由您在 Firebase Console 設定的 **Firestore Security Rules** 把關，不在前端硬編碼驗證。
- 本機初始匯入檔（`seed-data.local.json`）與 `firestore.rules` 已列入 `.gitignore`，不會上傳至公開 GitHub Repository。

## 檔案結構
- `index.html`：PWA 主程式（Google 登入畫面、Firestore 即時同步與離線快取、憑證／行程／待買／記帳／素食卡）
- `firebase-config.js`：Firebase Web 設定檔（部署前請填入您的專案參數）
- `manifest.json`：PWA 桌面安裝設定檔
- `sw.js`：Service Worker 離線外殼快取（不攔截 Firebase Auth / Firestore 連線）
- `.gitignore`：排除本地敏感匯入檔與安全規則檔

## 部署與啟用步驟

### 1. 設定 Firebase 專案
1. 於 [Firebase Console](https://console.firebase.google.com/) 建立專案並新增 **Web 應用程式**。
2. 將取得的 `firebaseConfig` 填入本專案的 `firebase-config.js`。
3. 開啟 **Authentication → Sign-in method → Google**，並於 **Settings → Authorized domains** 新增您的 GitHub Pages 網域（例如 `<username>.github.io`）。
4. 開啟 **Firestore Database**，並於 **規則（Rules）** 分頁貼上您的安全規則，限定路徑 `/trips/{tripId}/{document=**}` 僅允許已登入的家庭成員白名單 Email 讀寫。

### 2. 部署至 GitHub Pages
1. 確認 `.gitignore` 已生效（`seed-data.local.json` 與 `firestore.rules` 不在 git 追蹤清單中）。
2. 將公開檔案推送至 GitHub Repository，開啟 **Settings → Pages** 並選擇 `main` 分支根目錄。

### 3. 首次登入與匯入初始資料
1. 開啟 GitHub Pages 網址，以已加入 Firestore 白名單的 Google 帳號登入。
2. 登入後點選畫面上的 **「匯入初始資料 (JSON)」**，選擇本機的 `seed-data.local.json`，即可將所有憑證與 4 天行程安全寫入 Firestore。
3. 之後所有已授權裝置登入後皆會自動即時同步，並透過 Firestore IndexedDB 支援離線瀏覽與記帳。
