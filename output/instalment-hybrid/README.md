# Instalment hybrid cards

封面、分期方案頁、6 款產品頁，各有兩種尺寸（4:5 為 1080×1350，16:10 為 1600×1000），資料與版型都在 `card.html`。
封面和分期方案頁用程式生成的年輪圖形，不需要照片；分期方案頁的四個色點對應產品頁色帶的顏色。

## 產品照片
產品頁用的是 balaks.com.my 各款商品的第一張封面圖，放在 `photos/<款式>.jpg`（`static`、`neo`、`balak`、`soulneo`、`soul`、`stova`）。
各圖的商品頁網址與原圖位置記在 `photos/sources.json`。要換圖，直接覆蓋同名檔案後重新匯出。
4:5 版的裁切位置在 `card.html` 的 `posY`，用來讓整張桌子都留在畫面內。

## 匯出
```bash
NODE_PATH=$(npm root -g) node export.js "$PWD"          # 全部
NODE_PATH=$(npm root -g) node export.js "$PWD" static   # 單一款式（也可填 cover、plans）
```
輸出在 `export/`。

## 待確認的資料
- 6 個月那列的銀行是依「Up to 12 months」推定為 HSBC、Standard Chartered、Affin Bank。
- 起價（RM1,349 到 RM3,799）已和官網 collection 頁的商品價格核對過，完全一致；月付金額無法從官網核對，沿用你給的圖。
- 各款月付乘以 36 都小於或約等於起價（例如 Stova：RM101×36＝RM3,636，起價 RM3,799），不要加「÷ 36」這類算式。
