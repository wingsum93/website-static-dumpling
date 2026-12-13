import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'

const types = { html: 'text/html; charset=utf-8', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8', xml: 'application/xml; charset=utf-8' }
const port = Number(process.env.PORT || 3000)
createServer(async (req, res) => {
  const path = req.url.split('?')[0].replace(/\/$/, '/index.html')
  try {
    if (!/^\/(?:[a-z]+\/)?[\w-]+\.\w+$/.test(path)) throw Error()
    const data = await readFile('dist' + path)
    res.writeHead(200, { 'Content-Type': types[path.split('.').pop()] }).end(data)
  } catch {
    const page = await readFile('dist/404.html').catch(() => 'Not found')
    res.writeHead(404, { 'Content-Type': types.html }).end(page)
  }
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port))
