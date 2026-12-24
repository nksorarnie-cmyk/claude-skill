# Instalment cards（全部 4:5，1080×1350）

封面、分期方案頁、6 款產品頁，共 8 張。資料與版型都在 `card.html`，匯出圖在 `export/`。

## 版型
- **封面**：官網 Meja Stova 圖庫的特寫（`photos/cover.jpg`），標題壓在深色木紋上。
- **分期方案頁**：年輪圖形加四個期數，色點對應產品頁的顏色。
- **產品頁**：上方實拍，下方價格放在年輪上。36 個月是最外圈（奶油色），往內依序是 24、12、6、3 個月。每個期數的圓點都在同一條垂直軸上（像樹的取樣），用引線連到價格。

## 產品照片
`photos/<款式>.jpg`（`static`、`neo`、`balak`、`soulneo`、`soul`、`stova`）是 balaks.com.my 各款商品的第一張封面圖，`photos/sources.json` 記錄原圖位置。
4:5 版的裁切位置在 `card.html` 的 `PRODUCTS[款式].pos`，用來讓整張桌子都留在畫面內。

## 匯出
```bash
NODE_PATH=$(npm root -g) node export.js "$PWD"          # 全部
NODE_PATH=$(npm root -g) node export.js "$PWD" stova    # 單一張（cover、plans 或款式代碼）
```

## 待確認的資料
- 6 個月那列的銀行是依「Up to 12 months」推定為 HSBC、Standard Chartered、Affin Bank。
- 起價已和官網 collection 頁核對一致；月付金額無法從官網核對，沿用提供的圖。
- 各款月付乘以 36 都小於或約等於起價（例如 Stova：RM101×36＝RM3,636，起價 RM3,799），不要加「÷ 36」這類算式。
