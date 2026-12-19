# Rune Survivors：重建版原始碼

本專案是從編譯版本（網站曾提供的版本）重建的遊戲原始碼，依系統拆成易讀的檔案，
並盡可能恢復原本的名稱。它與離線版的 **Rune Survivors（管理員版）** 相同：
作者開發模式已啟用，包含管理員面板、內建的本機伺服器，以及珠寶商、無盡之塔、預設組合與節慶
等不需網路即可使用的功能。

網站已於 2026 年 12 月 2 日關閉。

## 從原始碼遊玩（Windows）

1. 安裝 **Node.js**（LTS 版本）：https://nodejs.org
2. 圖片與音效（`assets` 資料夾，約 280 MB）不包含在此壓縮檔中。請將現有遊戲資料夾
   （例如 `Rune Survivors (Admin)` 或其中的 `jogo` 資料夾）拖到 **`copiar-assets.bat`** 上。
3. 開啟 **`Jogar (codigo-fonte).bat`**。遊戲會在 http://localhost:8130 開啟。

存檔位於瀏覽器中，並依網址區分：透過 `localhost:8130` 開始遊戲時會是新的角色列表。
若要帶入原有存檔，請在原版遊戲的管理員面板中使用 **匯出存檔**，再在此處使用 **匯入存檔**。

非 Windows 系統：在專案資料夾執行 `node ferramentas/servir.mjs` 即可達到相同效果。

## Android App（APK）

`android/` 資料夾包含一個透過 WebView 開啟遊戲的小型 App，所有檔案都會封裝在 APK 中：
安裝後即可遊玩，不需要伺服器或網路。存檔會保存在 App 內。

- 每次修改 `android/` 時，GitHub Actions 都會編譯 App 應用程式殼層並在模擬器中測試
  （結果會推送到 `apk-build` 分支）。
- 最終 APK（包含 `assets` 資料夾）可透過 `android/montar-apk.sh` 建置（需要 Java 與 `zip`）。
- 務必使用相同的簽章金鑰簽署：若更換金鑰，手機將無法更新 App，也可能遺失存檔。

## 建置編譯版本（選用）

原始碼不需編譯即可直接在瀏覽器執行。若要產生與原版相同的打包與壓縮版本：

```
npm install
npm run build          (dist/：玩家使用的線上網站，包含登入、雲端存檔與商店；不含本機管理員面板)
npm run build:teste    (dist-teste/：測試用線上網站，包含本機管理員面板)
npm run build:offline  (dist-offline/：離線版本，用於 APK 與 Windows 套件)
npm run servidor       (啟動遊戲伺服器；請參閱 servidor/LEIA-ME.md)
```

## 專案結構

```
index.html, talents.html   遊戲頁面（程式從 src/main.js 與 src/paginas/talentos.js 載入）
estilos/jogo.css           所有遊戲畫面與介面樣式
admin/admin.js             管理員面板（建立物品、編輯屬性、解鎖關卡…）
src/                       遊戲程式
  main.js                  進入點：依照原版順序載入所有內容
  _ordem/                  固定載入順序的索引（請勿調整程式行的順序）
  motor/                   資源載入、Sprite、鏡頭、觸控操作、PNG
  dados/                   物品、卡片、怪物、職業、藥水、關卡與存檔
  habilidades/             各職業技能（投射物、區域、脈衝…）
  talentos/                各職業的天賦樹
  partida/  fases/  monstros/  entidades/  efeitos/   遊戲本體
  interface/  praca/  npcs/  joias/  torre/  wiki/  conquistas/  pets/  historia/
  conta/  rede/            帳號、角色與伺服器通訊
  offline/servidor-local.js   瀏覽器內的「伺服器」（支援離線使用）
  admin/                   管理員面板與遊戲之間的橋接
  seguranca/               原版遊戲防護機制（防機器人、對局資料完整性）
  i18n/                    翻譯（遊戲原以西班牙文撰寫；支援英文、葡萄牙文、日文與中文）
  novidades/               最新消息畫面（文字也在 docs/novidades/*.md）
vendor/                    原遊戲使用的函式庫：three.js r171、pixi.js 8.22.0 與 Vite 輔助工具
ferramentas/               本機伺服器、建置、Sprite 轉換器與重建紀錄
docs/novidades/            完整的遊戲更新紀錄（西班牙文、英文、中文）
```

一些實用資訊：

- 作者開發模式：在 `src/dados/fases-e-save.js` 設定 `let devMode = true;`。
- 管理員面板：`index.html` 中的 `<script src="admin/admin.js">`。
- 物品：在 `src/dados/itens.js` 使用 `defineItem(id, slot, cartas, [加成])`。

## 關於名稱恢復

編譯過程會移除原始名稱（只剩 `Qa`、`t`、`e` 等）。名稱的恢復方式如下：

- **手動詞彙表**：逐一讀取遊戲中最常使用的函式與變數（`loadAccount`、`openJeweler`、`translate` 等）。
- **自動辨識**：函式庫類別、物件鍵（`const {text, apply} = ...`），以及將 `new Container()` 改為 `container`、
  `byId("npc-options")` 改為 `npcOptionsEl`、`for (const monster of monsters)` 等類似模式。
- 若無法確認名稱，就保留編譯版本的簡短名稱。重新命名後，遊戲行為未發生變化：
  每次更名都會檢查作用域衝突，並在完成後測試遊戲。

程式也已還原壓縮工具移除的簡寫（`a(), b()` → 兩行程式；`x && f()` → `if (x) f()`；`!0` → `true`）。
原始註解已不存在，無法復原。`ferramentas/reconstrucao/nomes.json` 對應編譯版本的名稱與新名稱，
可用來與原版遊戲比對。

## 新增 Sprite（帽子等）

`ferramentas/sprites/spr-para-jogo.mjs` 可將 Ragnarok 的 `.spr` 與 `.act` 轉換成遊戲格式：

```
node ferramentas/sprites/spr-para-jogo.mjs chapeu.spr chapeu.act assets/parts/equip/acc_5086_m --parte
```

新增帽子範例（物品 5086）：

1. 使用 `--parte` 分別轉換男性與女性 Sprite，儲存到 `assets/parts/equip/acc_5086_m` 與 `acc_5086_f`。
2. 在 `assets/manifest.json` 的 `equipment.headgear` 中加入
   `"5086": {"m": "parts/equip/acc_5086_m.json", "f": "parts/equip/acc_5086_f.json"}`
   ，並在 `items` 中加入名稱、圖示（`items/5086.png`）與說明。
3. 在 `src/dados/itens.js` 中加入 `defineItem(5086, "head_mid", 0, [ ...加成 ])`
   （依帽子位置選擇 `head_top`、`head_mid` 或 `head_low`）。

不加 `--parte` 時會輸出一般彩色圖片，與怪物使用的圖片相同（位於 `assets/sprites/`）。
轉換器已使用測試用的 `.spr`／`.act` 檔案驗證；尚未使用真正的 Ragnarok 檔案進行測試。

## 測試方式

透過此原始碼在模擬手機瀏覽器中執行後，已確認以下功能：遊戲可正常開啟、管理員面板可建立物品
（含屬性編輯器）、珠寶商（建立、鑲嵌、取下、破壞寶石）、其他天賦分支、預設組合、
節慶（球體與獎勵）、離線無盡之塔，以及結束對局按鈕均可正常運作，主控台沒有錯誤。
`dist/` 版本也已通過相同的啟動畫面與建立物品測試。
