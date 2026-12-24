import { networkInterfaces } from 'node:os'
import { cpSync } from 'node:fs'
import { build, preview } from 'vite'

const local = Object.values(networkInterfaces()).flat().filter(ip =>
  ip.family === 'IPv4' && !ip.internal && /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip.address)
)
const host = process.argv.includes('--test-local') ? '127.0.0.1' : local[0]?.address
if (!host) throw new Error('PC의 유선 또는 Wi-Fi 연결을 확인해 주세요.')

await build()
for (const path of ['index.html', 'css', 'images', 'js']) cpSync(path, 'dist/' + path, { recursive: true })

const server = await preview({
  configFile: false,
  appType: 'mpa',
  preview: { host, port: 4173, cors: false }
})
console.log('\n휴대폰 브라우저에서 아래 주소를 열어 주세요. 종료하려면 이 창을 닫으세요.')
server.printUrls()
