// Posters for the LED wall, drawn on a 2:1 canvas so they stay sharp and weigh nothing.
const FONT = '"Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif'
export const W = 2048
export const H = 1024

function fit(g, text, x, baseline, width, { weight = 900, max = 2000, align = 'left' } = {}) {
  g.font = `${weight} 100px ${FONT}`
  const size = Math.min(max, (100 * width) / g.measureText(text).width)
  g.font = `${weight} ${size}px ${FONT}`
  g.textAlign = align
  g.textBaseline = 'alphabetic'
  g.fillText(text, x, baseline)
  return size
}
// Fill a box exactly, stretching the letters a little if needed.
function block(g, text, x, y, w, h, weight = 900) {
  g.save()
  g.font = `${weight} 400px ${FONT}`
  g.textAlign = 'left'
  g.textBaseline = 'alphabetic'
  const m = g.measureText(text)
  const mw = m.actualBoundingBoxRight + m.actualBoundingBoxLeft
  const mh = m.actualBoundingBoxAscent
  g.translate(x, y + h)
  g.scale(w / mw, h / mh)
  g.fillText(text, m.actualBoundingBoxLeft, 0)
  g.restore()
}
const fill = (g, c) => { g.fillStyle = c; g.fillRect(0, 0, W, H) }

const art = {
  name(g) {
    fill(g, '#c4122a')
    const r = g.createRadialGradient(W / 2, H * 1.15, 80, W / 2, H, W * 0.7)
    r.addColorStop(0, '#f0303a'); r.addColorStop(1, '#8d0a1f')
    g.fillStyle = r; g.fillRect(0, 0, W, H)
    g.fillStyle = '#fff6f2'
    block(g, 'ABHINAY', 70, 64, W - 140, 428)
    block(g, 'GANGWAR', 70, 532, W - 140, 428)
  },
  bars(g) {
    fill(g, '#101012')
    const c = ['#d8d8d8', '#d6cf2a', '#2accce', '#2ac84a', '#c93bc4', '#d0272c', '#2838c8']
    c.forEach((x, i) => { g.fillStyle = x; g.fillRect((i * W) / 7, 0, W / 7 + 1, H * 0.72) })
    for (let i = 0; i < 12; i++) { const v = Math.round((i / 11) * 230); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect((i * W) / 12, H * 0.72, W / 12 + 1, H) }
  },
  illuminate(g) {
    fill(g, '#1a0a02')
    const cx = W / 2, cy = 400
    const r = g.createRadialGradient(cx, cy, 20, cx, cy, 1150)
    r.addColorStop(0, '#fff3cf'); r.addColorStop(0.12, '#ffc35a'); r.addColorStop(0.45, '#c9560f'); r.addColorStop(1, '#2a0d02')
    g.fillStyle = r; g.fillRect(0, 0, W, H)
    g.save(); g.translate(cx, cy); g.fillStyle = 'rgba(255,236,190,.2)'
    for (let i = 0; i < 28; i++) { g.rotate((Math.PI * 2) / 28); g.beginPath(); g.moveTo(230, -10); g.lineTo(1500, -64); g.lineTo(1500, 64); g.lineTo(230, 10); g.fill() }
    g.restore()
    // bulb
    g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(cx, cy - 40, 190, 0, 7); g.fill()
    g.fillRect(cx - 82, cy + 100, 164, 80)
    g.fillStyle = '#43200a'; [0, 1, 2].forEach((i) => g.fillRect(cx - 82, cy + 192 + i * 30, 164, 18))
    g.strokeStyle = '#e0690c'; g.lineWidth = 13; g.lineJoin = 'round'; g.beginPath()
    g.moveTo(cx - 46, cy + 150); g.lineTo(cx - 74, cy - 40); g.lineTo(cx - 28, cy + 8); g.lineTo(cx, cy - 58); g.lineTo(cx + 28, cy + 8); g.lineTo(cx + 74, cy - 40); g.lineTo(cx + 46, cy + 150); g.stroke()
    g.fillStyle = '#fff3d6'; block(g, 'ILLUMINATE', 80, 726, W - 160, 232)
  },
  bizzmantra(g) {
    fill(g, '#06603c')
    const paddle = (x, y, r, a, bg, fg, t) => {
      g.save(); g.translate(x, y); g.rotate(a)
      g.fillStyle = '#e5bd83'; g.fillRect(-26, r * 0.8, 52, 520)
      g.fillStyle = '#c4935a'; g.fillRect(8, r * 0.8, 18, 520)
      g.fillStyle = bg; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill()
      g.strokeStyle = fg; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, r - 28, 0, 7); g.stroke()
      g.fillStyle = fg; g.font = `900 ${r * 1.15}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 0, r * 0.06)
      g.restore()
    }
    paddle(1330, 520, 200, -0.24, '#0aa567', '#eafff2', '₹')
    paddle(1810, 470, 215, 0.26, '#0aa567', '#eafff2', '₹')
    paddle(1575, 330, 262, 0.02, '#fbfff9', '#d3202f', 'SOLD')
    g.fillStyle = '#f3fff6'
    block(g, 'BIZZ', 80, 90, 920, 380); block(g, 'MANTRA', 80, 510, 920, 380)
    g.fillStyle = '#ffd34d'; g.fillRect(80, 924, 920, 20)
  },
  squid(g) { fill(g, '#d2174b'); g.fillStyle = '#fff'; block(g, 'SQUID GAME', 90, 300, W - 180, 420) },
  spark(g) {
    fill(g, '#f3e7da')
    const cols = 11, rows = 5, s = 150, gx = 26, ox = (W - cols * (s + gx) + gx) / 2, oy = 58
    const hot = new Set([2, 9, 15, 17, 24, 27, 32, 40, 43, 50])
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = r * cols + c, x = ox + c * (s + gx), y = oy + r * (s * 0.62 + gx), h = s * 0.62
      g.fillStyle = hot.has(i) ? '#ff4a1c' : '#e2cfba'; g.fillRect(x, y, s, h)
      g.fillStyle = hot.has(i) ? '#ffd0b8' : '#cbb298'; g.fillRect(x, y + h - 20, s, 20)
      if (hot.has(i)) { g.save(); g.translate(x + s / 2, y + h / 2 - 9); g.fillStyle = '#fff7ea'; for (let k = 0; k < 8; k++) { g.rotate(Math.PI / 4); g.fillRect(-4, 7, 8, k % 2 ? 16 : 27) } g.restore() }
    }
    g.fillStyle = '#20120c'; block(g, 'STARTUP SPARK EXPO', 80, 730, W - 160, 230)
  },
  nec(g) {
    fill(g, '#f1efec')
    g.fillStyle = '#d5152c'; block(g, '56', 980, 78, 990, 868)
    g.fillStyle = '#141114'
    block(g, 'ALL INDIA', 80, 78, 780, 230); block(g, 'RANK', 80, 360, 780, 300)
    g.fillStyle = '#d5152c'; g.fillRect(80, 706, 780, 240); g.fillStyle = '#fff'; block(g, 'OF 4,000+ TEAMS', 116, 750, 708, 152)
  },
  esummit(g) {
    const s = g.createLinearGradient(0, 0, 0, H); s.addColorStop(0, '#0b1f63'); s.addColorStop(1, '#3f86ff')
    g.fillStyle = s; g.fillRect(0, 0, W, H)
    const ridge = (pts, c, c2) => {
      g.fillStyle = c; g.beginPath(); g.moveTo(0, H); pts.forEach((p) => g.lineTo(p[0], p[1])); g.lineTo(W, H); g.fill()
      if (c2) { const [px, py] = pts.reduce((a, b) => (b[1] < a[1] ? b : a)); g.fillStyle = c2; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 420, H); g.lineTo(px + 70, H); g.lineTo(px - 30, py + 240); g.lineTo(px + 40, py + 150); g.fill() }
    }
    ridge([[0, 620], [320, 400], [620, 600], [980, 330], [1500, 640], [1800, 470], [2048, 600]], '#2b62d6')
    ridge([[0, 860], [500, 640], [900, 800], [1520, 170], [2048, 700]], '#e8f1ff', '#9dbcf5')
    g.fillStyle = '#ff4a3d'; g.fillRect(1516, 60, 9, 122); g.beginPath(); g.moveTo(1525, 60); g.lineTo(1628, 92); g.lineTo(1525, 124); g.fill()
    g.fillStyle = '#fff'; block(g, 'E-SUMMIT', 80, 90, 1130, 300)
    g.fillStyle = '#0b1f63'; block(g, 'IIT BOMBAY', 80, 780, 1130, 180)
    g.fillStyle = '#ffffff'; fit(g, "'26", 84, 660, 400, { max: 330 })
  },
  trishul(g) {
    const r = g.createRadialGradient(1520, 500, 40, 1520, 500, 1500)
    r.addColorStop(0, '#ffab38'); r.addColorStop(0.45, '#e4530c'); r.addColorStop(1, '#5d1204')
    g.fillStyle = r; g.fillRect(0, 0, W, H)
    g.save(); g.translate(1560, 0); g.fillStyle = '#fff4df'
    g.fillRect(-24, 380, 48, 700)
    g.beginPath(); g.moveTo(0, 60); g.quadraticCurveTo(94, 230, 34, 400); g.lineTo(-34, 400); g.quadraticCurveTo(-94, 230, 0, 60); g.fill()
    for (const s of [-1, 1]) {
      g.save(); g.scale(s, 1); g.beginPath(); g.moveTo(0, 560); g.bezierCurveTo(230, 560, 250, 420, 218, 290); g.lineTo(176, 330); g.quadraticCurveTo(190, 190, 268, 110)
      g.quadraticCurveTo(330, 250, 306, 390); g.bezierCurveTo(280, 560, 150, 640, 0, 640); g.fill(); g.restore()
    }
    g.fillRect(-110, 690, 220, 30); g.restore()
    g.fillStyle = '#fff4df'; block(g, 'TRISHUL', 80, 110, 1080, 520)
    block(g, 'PRODUCTION HEAD', 80, 700, 1080, 210)
  },
}

export function drawArt(key, canvas = document.createElement('canvas')) {
  canvas.width = W; canvas.height = H
  const g = canvas.getContext('2d')
  ;(art[key] || art.name)(g)
  return canvas
}
export function drawCover(img, w = W, h = H, canvas = document.createElement('canvas'), focusY = 0.35) {
  canvas.width = w; canvas.height = h
  const g = canvas.getContext('2d')
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight)
  const iw = img.naturalWidth * s, ih = img.naturalHeight * s
  g.drawImage(img, (w - iw) / 2, (h - ih) * focusY, iw, ih)
  return canvas
}
// Portrait side screens
export function drawSide(lines, canvas = document.createElement('canvas')) {
  canvas.width = 640; canvas.height = 960
  const g = canvas.getContext('2d')
  g.fillStyle = '#fff6f2'; g.fillRect(0, 0, 640, 960)
  g.fillStyle = '#b30f26'
  const h = (960 - 100 - (lines.length - 1) * 34) / lines.length
  lines.forEach((t, i) => block(g, t, 50, 50 + i * (h + 34), 540, h))
  return canvas
}
export const loadFonts = () => Promise.all([document.fonts.load(`900 100px ${FONT}`, 'ABC'), document.fonts.ready]).catch(() => {})
