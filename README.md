# 肥貓餃子 紅磡店網站

肥貓餃子（Fat Cat Dumpling）位於香港紅磡。這個靜態網站讓顧客在到店前查閱餃子口味、烹調方式、價錢及店舖地址。

**店舖地址**　香港九龍紅磡差館里 21–27 號富業大廈 5 號舖

## 餐牌

| 款式 | 份量 | 售價（港幣） |
| --- | --- | ---: |
| 餃子麵 | 每碗配 6 隻餃子 | $38 |
| 淨餃子（試食價） | 6 隻 | $20 |
| 淨餃子 | 8 隻 | $26 |
| 淨餃子 | 12 隻 | $38 |

**餃子口味**　鮮肉粟米餃、冬菇鮮肉餃、芹菜餃、韭菜餃、莧茜餃

**烹調方式**　水餃、煎餃

## 網站頁面

- **首頁**　簡介紅磡店，提供餐牌及店舖地址的連結。
- **關於我們**　介紹肥貓餃子，列出完整店舖地址。
- **產品頁**　展示餃子口味、烹調方式、份量及售價，清楚標明試食價。

## 開發與部署

網站以 Node.js 產生三個內容頁面及一個靜態 404 錯誤頁面，毋須安裝 npm 套件。

開發及建置使用 [Node.js 24.x 最新版本](https://nodejs.org/dist/latest-v24.x/)。如已安裝 nvm，可在專案根目錄執行以下指令，按 `.nvmrc` 安裝並切換版本。

```sh
nvm install
nvm use
npm start
```

執行後可在 [本機首頁](http://127.0.0.1:3000/)、[餃子餐牌](http://127.0.0.1:3000/products/) 和 [關於我們](http://127.0.0.1:3000/about/) 預覽。修改檔案後，執行 `npm run build` 並重新整理瀏覽器。

建置會根據頁面清單產生 `dist/sitemap.xml`。同時產生的 `dist/robots.txt` 允許搜尋器抓取所有頁面，並列出網站地圖網址。

建置預設使用正式網址 [https://dumpling.fatboytech.org](https://dumpling.fatboytech.org)。如需部署至其他網域，可透過 `SITE_URL` 指定根網址。

```sh
npm run build
```

將 `dist/` 內的所有檔案及子目錄複製至 Nginx 的網站根目錄，保留目錄結構，並以 `index.html` 為預設首頁。正式環境毋須執行 Node.js 服務。

在 Nginx 的 `server` 區塊加入以下設定，讓無效網址顯示自訂頁面並保留 HTTP 404 狀態碼。

```nginx
error_page 404 /404.html;
```

## 維護

- 在 `build.mjs` 更新店舖地址、口味、價錢及頁面內容。改價時請同步更新本文件。
- 樣式及插畫位於 `assets/`。標題採用 Noto Serif TC 字型子集，新增標題用字時請檢查字型顯示。字型授權見 [SIL Open Font License](assets/OFL.txt)。

## 授權

[Apache License 2.0](LICENSE)
