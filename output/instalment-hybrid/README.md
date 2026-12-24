# Instalment hybrid cards

6 款產品 × 2 種尺寸（4:5 為 1080×1350，16:10 為 1600×1000），資料與版型都在 `card.html`。

## 換成正式產品圖
把圖放進 `photos/`，檔名用款式代碼，重新匯出即可：
`static.jpg`、`neo.jpg`、`balak.jpg`、`soulneo.jpg`、`soul.jpg`、`stova.jpg`

沒有對應檔案時，會自動用 `placeholder-wide.jpg`（4:5）和 `placeholder-tall.jpg`（16:10）。
暫代照片的出處見 `placeholder-credit.json`（Unsplash，非 BALAK's 產品）。

## 匯出
```bash
NODE_PATH=$(npm root -g) node export.js "$PWD"          # 全部
NODE_PATH=$(npm root -g) node export.js "$PWD" static   # 單一款式
```
輸出在 `export/`。

## 待確認的資料
- 6 個月那列的銀行是依「Up to 12 months」推定為 HSBC、Standard Chartered、Affin Bank。
- 各款月付乘以 36 都小於或約等於起價（例如 Stova：RM101×36＝RM3,636，起價 RM3,799），不要加「÷ 36」這類算式。
