import { createCanvas, loadImage, type SKRSContext2D } from '@napi-rs/canvas'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { drawVoices } from '../src/renderer/lib/voiceField.ts'
import { appIcon, makeIco } from '../src/main/util/png.ts'

// Put a square picture into resources/logo.png and run "npm run icon": every icon of the app is made from it.
const LOGO = 'resources/logo.png'
mkdirSync('resources', { recursive: true })
const logo = existsSync(LOGO) ? await loadImage(LOGO) : null
if (logo && (logo.width !== logo.height || logo.width < 256)) throw new Error(`${LOGO} must be square and at least 256 px, it is ${logo.width}x${logo.height}`)

/** The logo has five woven strands, which run together at tray size: there I draw three plain ones in its colours. */
function smallIcon(size: number): Buffer {
  const canvas = createCanvas(size, size)
  const ctx = canvas.getContext('2d')
  ctx.scale(size / 16, size / 16)
  ctx.fillStyle = '#0a0a0b'
  ctx.beginPath()
  ctx.roundRect(0, 0, 16, 16, 3.5)
  ctx.fill()
  ctx.lineCap = 'round'
  ctx.lineWidth = 1.9
  for (const [x, color] of [
    [3, '#a9bdf5'],
    [13, '#a9bdf5'],
    [8, '#d2d2d8']
  ] as const) {
    const paint = ctx.createLinearGradient(0, 3, 0, 9.5)
    paint.addColorStop(0.45, color)
    paint.addColorStop(1, '#ffb765')
    ctx.strokeStyle = paint
    ctx.beginPath()
    ctx.moveTo(x, 2.6)
    ctx.bezierCurveTo(x, 6.5, 8, 6, 8, 10)
    ctx.stroke()
  }
  ctx.strokeStyle = '#ffb765'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(8, 9.5)
  ctx.lineTo(8, 13.4)
  ctx.stroke()
  return canvas.toBuffer('image/png')
}

function icon(size: number): Buffer {
  if (!logo) return appIcon(size)
  if (size <= 24) return smallIcon(size)
  // Halving step by step keeps thin lines that one big reduction would lose.
  let from = createCanvas(logo.width, logo.height)
  const full = from.getContext('2d')
  // Generated pictures are full squares, so the corners are rounded here, as on the drawn icon.
  full.beginPath()
  full.roundRect(0, 0, logo.width, logo.height, logo.width * 0.22)
  full.clip()
  full.drawImage(logo, 0, 0)
  for (let s = logo.width; s > size; ) {
    s = Math.max(size, Math.ceil(s / 2))
    const to = createCanvas(s, s)
    const ctx = to.getContext('2d')
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(from, 0, 0, s, s)
    from = to
  }
  return from.toBuffer('image/png')
}

writeFileSync('resources/icon.ico', makeIco([16, 24, 32, 48, 64, 128, 256].map((size) => ({ size, data: icon(size) }))))
writeFileSync('resources/icon.png', icon(512))
// Electron picks the file for the scale of the screen by its name.
for (const [name, size] of [['tray', 16], ['tray@1.5x', 24], ['tray@2x', 32]] as const) writeFileSync(`resources/${name}.png`, logo ? smallIcon(size) : appIcon(size))

/** NSIS reads only plain 24-bit BMP: rows from the bottom up, padded to four bytes. */
function bmp(ctx: SKRSContext2D, w: number, h: number): Buffer {
  const px = ctx.getImageData(0, 0, w, h).data
  const row = Math.ceil((w * 3) / 4) * 4
  const out = Buffer.alloc(54 + row * h)
  out.write('BM')
  out.writeUInt32LE(out.length, 2)
  out.writeUInt32LE(54, 10)
  out.writeUInt32LE(40, 14)
  out.writeInt32LE(w, 18)
  out.writeInt32LE(h, 22)
  out.writeUInt16LE(1, 26)
  out.writeUInt16LE(24, 28)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      const o = 54 + (h - 1 - y) * row + x * 3
      out[o] = px[i + 2]
      out[o + 1] = px[i + 1]
      out[o + 2] = px[i]
    }
  return out
}

// The picture beside the first and the last page of the installer: the voices of the main window, standing upright.
const W = 328
const H = 628
const side = createCanvas(W, H)
const ctx = side.getContext('2d')
ctx.translate(W, 0)
ctx.rotate(Math.PI / 2)
drawVoices(ctx as unknown as CanvasRenderingContext2D, H, W, 6, {
  threads: 18,
  knot: 0.72,
  state: { remote: 0.35, user: 0.15, answering: false, still: false },
  colors: { remote: '#a9bdf5', user: '#adadb6', answer: '#ffb765' },
  pointer: null
})
ctx.resetTransform()
ctx.globalCompositeOperation = 'destination-over'
ctx.fillStyle = '#0a0a0b'
ctx.fillRect(0, 0, W, H)
writeFileSync('resources/installerSidebar.bmp', bmp(ctx, W, H))
