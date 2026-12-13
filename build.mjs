import { cp, mkdir, writeFile } from 'node:fs/promises'

const site = new URL(process.env.SITE_URL || 'https://dumpling.fatboytech.org')
if (!['http:', 'https:'].includes(site.protocol) || site.href !== site.origin + '/') {
  throw new Error('SITE_URL must be an HTTP(S) origin without a path, credentials, query or fragment')
}

const address = '香港九龍紅磡差館里 21–27 號富業大廈 5 號舖'
const map = 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(address)
const flavours = ['鮮肉粟米餃','冬菇鮮肉餃','芹菜餃','韭菜餃','莧茜餃']
const dishes = [['淨餃子','6 隻',20],['淨餃子','8 隻',26],['淨餃子','12 隻',38],['餃子麵','每碗 6 隻餃子',38]]
const icon = path => `<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`
const pin = icon('<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>')
const arrow = icon('<path d="M3 12h18m-7-7 7 7-7 7"/>')
const logo = `<a href="/" class="logo"><img src="/assets/logo.svg" alt="" width="58" height="52"><span>肥貓餃子<small>FAT CAT DUMPLING</small></span></a>`
const cat = '<img class="cat" src="/assets/cat.svg" alt="笑瞇瞇的橘貓抱着一大碗餃子" width="640" height="540">'
const menuLink = `<a class="button" href="/products/">查看餐牌 ${arrow}</a>`
const location = `<section class="location wrap" id="location"><div><h2>紅磡店</h2><address>${address}</address></div><a class="button" href="${map}">${pin} Google 地圖</a></section>`
const list = `<div class="prices">${dishes.map(([name,size,price],i) => `<div><strong>${name}</strong><span>${size}</span>${i===0?'<em>試食價</em>':''}<b>$${price}</b></div>`).join('')}</div>`
const home = `<section class="wrap hero"><div class="intro"><div class="eyebrow">香港・紅磡</div>
<h1>一口餃子<span>滿滿幸福<svg viewBox="0 0 340 24" aria-hidden="true"><path d="M2 20Q115 -8 335 10Q340 14 331 15Q142 7 2 23Z"/></svg></span></h1>
<p>五款滋味餃子，水餃、煎餃任你揀。<br>嚟紅磡，食碗熱辣辣嘅餃子麵！</p>
<div class="actions">${menuLink}<a href="#location">${pin} 店舖位置</a></div></div>${cat}</section>
<section class="peach"><h2 class="title">餃子餐牌</h2>${list}<a class="more" href="/products/">睇晒五款口味 ${arrow}</a></section>${location}`
const products = `<section class="menu wrap"><h1 class="title">餃子餐牌</h1>
<div class="menuGrid"><div><h2>五款口味</h2><ul>${flavours.map(f=>`<li>${f}</li>`).join('')}</ul><h2>烹調方式</h2><p>水餃　／　煎餃</p></div>
<div><h2>份量及價錢 <small>港幣 HKD</small></h2>${list}</div></div></section>${location}`
const about = `<section class="wrap hero about"><div><div class="eyebrow">關於我們</div><h1>紅磡的<span>肥貓餃子</span></h1><p>我哋係肥貓餃子，<br>喺紅磡差館里賣餃子。</p><p>鍾意香脆嘅，可以揀煎餃。想食得清淡啲，就試吓水餃。第一次嚟，不妨由六隻淨餃子開始，搵出你最鍾意嘅口味。</p>${menuLink}</div>${cat}</section>${location}`
const missing = `<section class="missing wrap">
<img src="/assets/lost-cat.svg" width="600" height="292" alt="404">
<h1>搵唔到呢一頁</h1>
<p>網址可能打錯咗，或者呢一頁已經搬走咗。</p>
<div class="actions"><a class="button" href="/">返回首頁</a><a href="/products/">查看餐牌 ${arrow}</a></div>
</section>`
const pages = [['','首頁',home],['products','餃子餐牌',products],['about','關於我們',about]]
const pagePath = slug => slug ? `/${slug}/` : '/'
await cp('assets','dist/assets',{recursive:true})
function renderPage(slug,title,content) {
  const nav = pages.map(([key,label])=>`<a href="${pagePath(key)}" ${slug===key?'aria-current="page"':''}>${label}</a>`).join('')
  return `<!doctype html>
<html lang="zh-HK"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}｜肥貓餃子 紅磡店</title>
<meta name="description" content="紅磡肥貓餃子｜${title}。五款餃子口味，水餃、煎餃任揀。${address}。">
<link rel="icon" href="/assets/logo.svg"><link rel="stylesheet" href="/assets/site.css"></head>
<body><header><div class="wrap">${logo}<nav aria-label="主要導覽">${nav}</nav><a class="button" href="${map}">${pin} 前往小店</a></div></header>
<main>${content}</main><footer><div class="wrap">${logo}<small>© 肥貓餃子</small></div></footer></body></html>`
}

for (const [slug,title,content] of pages) {
  await mkdir('dist/'+slug,{recursive:true})
  await writeFile(`dist/${slug}/index.html`,renderPage(slug,title,content))
}
await writeFile('dist/404.html',renderPage(null,'404 搵唔到呢一頁',missing))

const entries = pages.map(([slug]) => {
  const url = new URL(pagePath(slug), site).href.replaceAll('&', '&amp;')
  return `  <url><loc>${url}</loc></url>`
})
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`)
await writeFile('dist/robots.txt', `User-agent: *
Allow: /

Sitemap: ${site.origin}/sitemap.xml
`)
