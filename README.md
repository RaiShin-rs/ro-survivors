# Rune Survivors：重建的原始碼

本專案是從編譯版本（網站原本提供的版本）重建並整理成可閱讀檔案的遊戲程式碼，
盡可能依系統分類並恢復實際名稱。它與離線版的 **Rune Survivors (Admin)** 使用相同版本：
開發者模式仍為啟用狀態，包含管理員面板及內建的本機伺服器（珠寶商、無盡之塔、預設設定與節慶
功能都能在沒有網路的情況下使用）。

網站已於 2026 年 12 月 2 日停止運作。

## 從原始碼遊玩（Windows）

1. 安裝 **Node.js**（LTS 版本）：https://nodejs.org
2. 圖片與音效（`assets` 資料夾，約 280 MB）不包含在此壓縮檔中。請將你已有的遊戲資料夾
   （例如 `Rune Survivors (Admin)` 或其中的 `jogo` 資料夾）拖到 **`copiar-assets.bat`** 上。
3. 開啟 **`Jogar (codigo-fonte).bat`**。遊戲會在 http://localhost:8130 開啟。

遊戲存檔保存在瀏覽器中，並依網址分開：在 `localhost:8130` 開始遊戲時沒有角色。
若要匯入既有角色，請在原本遊戲的管理員面板中使用 **匯出存檔**，再在此處使用 **匯入存檔**。

非 Windows 系統：在專案資料夾執行 `node ferramentas/servir.mjs` 可取得相同效果。

## Android 應用程式（APK）

`android/` 資料夾包含一個透過 WebView 開啟遊戲的小型應用程式；所有檔案都在 APK 內：
安裝後即可在沒有伺服器與網路的情況下遊玩。存檔保存在應用程式本身。

- GitHub Actions 會在 `android/` 有任何變更時編譯應用程式殼層並在模擬器中測試
  （結果會送到 `apk-build` 分支）。
- 最終 APK（包含 `assets` 資料夾）可透過 `android/montar-apk.sh` 建置（需要 Java 與 `zip`）。
- 必須一直使用相同的簽章金鑰：若金鑰不同，手機無法更新應用程式，而且存檔可能會遺失。

## 建置編譯版本（選用）

程式碼可直接在瀏覽器執行，不需要編譯。若要產生與原始版本相似、已封裝並壓縮的版本：

```
npm install
npm run build          (dist/: 玩家線上網站，包含登入、雲端存檔與商店；不含本機管理員面板)
npm run build:teste    (dist-teste/: 線上測試網站，包含本機管理員面板)
npm run build:offline  (dist-offline/: 不使用伺服器，用於 APK 與 PC 套件)
npm run servidor       (執行遊戲伺服器；請參閱 servidor/LEIA-ME.md)
```

## 專案結構

```
index.html, talents.html   遊戲頁面（程式由 src/main.js 與 src/paginas/talentos.js 載入）
estilos/jogo.css           所有遊戲畫面樣式
admin/admin.js             管理員面板（建立物品、編輯屬性、解鎖關卡……）
src/                       遊戲程式
  main.js                  進入點：依原始遊戲順序載入所有模組
  _ordem/                  固定載入順序的索引（不要改動各列的順序）
  motor/                   資源載入、Sprite、攝影機、觸控控制、PNG
  dados/                   物品、卡片、怪物、職業、藥水、關卡與存檔
  habilidades/             各職業技能（類型：投射物、區域、脈衝……）
  talentos/                各職業的天賦樹
  partida/  fases/  monstros/  entidades/  efeitos/   遊戲核心
  interface/  praca/  npcs/  joias/  torre/  wiki/  conquistas/  pets/  historia/
  conta/  rede/            帳號、角色與伺服器通訊
  offline/servidor-local.js   在瀏覽器內執行的「伺服器」（用於離線運作）
  admin/                   管理員面板與遊戲之間的橋接
  seguranca/               原始遊戲保護機制（防機器人、對局資料保護）
  i18n/                    翻譯（遊戲原文為西班牙文；包含英文、葡萄牙文、日文與中文）
  novidades/               更新內容畫面（文字也位於 docs/novidades/*.md）
vendor/                    原遊戲內的函式庫：three.js r171、pixi.js 8.22.0 與 Vite 工具
ferramentas/               本機伺服器、建置、Sprite 轉換器與重建紀錄
docs/novidades/            完整遊戲更新紀錄（西班牙文、英文、中文）
```

部分實用資訊：

- 開發者模式：`src/dados/fases-e-save.js` 中的 `let devMode = true;`。
- 管理員面板：`index.html` 中的 `<script src="admin/admin.js">`。
- 物品：`src/dados/itens.js` 中的 `defineItem(id, slot, cartas, [bônus])`。

## 關於名稱

編譯後的程式會移除原始名稱（只剩 `Qa`、`t`、`e` 等）。名稱的恢復方式如下：

- **人工對照**：逐一閱讀並命名遊戲中最常使用的函式與變數（`loadAccount`、`openJeweler`、`translate` 等）。
- **自動辨識**：函式庫的類別、物件鍵（`const {text, apply} = ...`）、`new Container()` → `container`、
  `byId("npc-options")` → `npcOptionsEl`、`for (const monster of monsters)` 等類似模式。
- 若無可靠線索，則保留編譯版本中的短名稱。更名未改變任何行為：
  每次更名都會檢查作用域衝突，之後也會測試遊戲。

縮小工具產生的簡寫也已還原（`a(), b()` → 兩行；`x && f()` → `if (x) f()`；`!0` → `true`）。
原始註解已不存在，無法還原。`ferramentas/reconstrucao/nomes.json` 對照編譯名稱與新名稱，
可用來與原始遊戲比對。

## 新增 Sprite（帽子及其他裝備）

`ferramentas/sprites/spr-para-jogo.mjs` 可將 Ragnarok 的 `.spr` + `.act` 轉成遊戲格式：

```
node ferramentas/sprites/spr-para-jogo.mjs chapeu.spr chapeu.act assets/parts/equip/acc_5086_m --parte
```

以新增帽子為例（物品編號 5086）：

1. 使用 `--parte` 分別轉換男性與女性 Sprite，儲存到 `assets/parts/equip/acc_5086_m` 與 `acc_5086_f`。
2. 在 `assets/manifest.json` 的 `equipment.headgear` 中新增
   `"5086": {"m": "parts/equip/acc_5086_m.json", "f": "parts/equip/acc_5086_f.json"}`
   並在 `items` 中新增名稱、圖示（`items/5086.png`）與描述。
3. 在 `src/dados/itens.js` 中新增 `defineItem(5086, "head_mid", 0, [ ...bônus ])`
   （依帽子位置選用 `head_top`、`head_mid` 或 `head_low`）。

不使用 `--parte` 時，會產出一般彩色圖片，與怪物的圖片相同（位於 `assets/sprites/`）。
轉換器已使用測試環境中的 `.spr`/`.act` 檔案驗證，但尚未使用真正的 Ragnarok 檔案測試。

## 測試方式

透過模擬手機瀏覽器執行本專案後，已確認：遊戲可正常開啟、管理員面板可建立物品（含屬性編輯器）、
珠寶商（建立、鑲嵌、取下、破壞）、其他分支的天賦、預設設定、節慶活動（球與獎勵）、
離線無盡之塔，以及結束對局按鈕；主控台沒有任何錯誤。
`dist/` 版本也已通過相同的開啟與建立物品測試。
