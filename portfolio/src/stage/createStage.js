import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { wallVert, wallFrag, floorFrag, beamVert, beamFrag } from './shaders.js'
import { drawArt, drawCover, drawSide, loadFonts } from './wallArt.js'
import { looks, blendLooks } from './looks.js'

const WALL = { w: 18, h: 9, y: 2.1, z: -10 }
const DECK = 1.2
const GHOST = new THREE.Vector3(0, DECK, -2.4)
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
const rand = (i) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) }

export async function createStage(canvas, { events, person, small, reduced }) {
  await loadFonts()
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: small, powerPreference: 'high-performance' })
  renderer.setClearColor('#000000')
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.toneMappingExposure = 1.0
  const scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2('#070508', 0.0125)
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 160)
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy())

  /* ---------- wall content ---------- */
  const texOf = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t }
  const wallTex = { black: texOf(Object.assign(document.createElement('canvas'), { width: 4, height: 4 })), name: texOf(drawArt('name')), bars: texOf(drawArt('bars')) }
  const loadImage = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })
  const eventTex = (key) => {
    if (wallTex[key]) return wallTex[key]
    const e = events.find((x) => x.id === key)
    if (!e) return wallTex.name
    const t = (wallTex[key] = texOf(drawArt(e.art === 'photo' ? e.id : e.art)))
    if (e.photo) loadImage(e.photo).then((img) => { drawCover(img, undefined, undefined, t.image); t.needsUpdate = true }).catch(() => {})
    return t
  }

  const shared = {
    tA: { value: wallTex.black }, tB: { value: wallTex.black }, uMix: { value: 1 }, uOn: { value: 0 }, uGain: { value: 1 },
    uSpot: { value: new THREE.Vector3(0, DECK, -3) }, uSpotI: { value: 0 }, uGhost: { value: 1 }, uGhostP: { value: GHOST },
    uWash: { value: new THREE.Color(0) }, uHouse: { value: 0 }, uT: { value: 0 },
    uWallRect: { value: new THREE.Vector4(0, WALL.y - DECK * 0 , WALL.w, WALL.h) }, uWallZ: { value: WALL.z },
  }
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(WALL.w, WALL.h), new THREE.ShaderMaterial({ vertexShader: wallVert, fragmentShader: wallFrag, uniforms: shared }))
  wall.position.set(0, WALL.y + WALL.h / 2, WALL.z)
  scene.add(wall)

  /* ---------- building ---------- */
  const black = new THREE.MeshStandardMaterial({ color: '#0c0b0d', roughness: 0.85 })
  const metal = new THREE.MeshStandardMaterial({ color: '#1b1b20', roughness: 0.45, metalness: 0.7 })
  const box = (w, h, d, x, y, z, m = black) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); scene.add(b); return b }
  box(WALL.w + 0.7, WALL.h + 0.7, 0.4, 0, WALL.y + WALL.h / 2, WALL.z - 0.25, metal)
  // deck
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(30, 15), new THREE.ShaderMaterial({ vertexShader: wallVert, fragmentShader: floorFrag, uniforms: shared }))
  deck.rotation.x = -Math.PI / 2; deck.position.set(0, DECK, -6); scene.add(deck)
  box(30, DECK, 0.3, 0, DECK / 2 - 0.02, 1.38)
  const lipMat = new THREE.MeshBasicMaterial({ color: '#ffffff' })
  box(30, 0.045, 0.03, 0, DECK - 0.1, 1.55, lipMat)
  // proscenium and back wall
  box(9, 20, 1.2, -23, 9, -1.5); box(9, 20, 1.2, 23, 9, -1.5); box(40, 6, 1.2, 0, 16.6, -1.5)
  box(60, 24, 0.5, 0, 10, -14); box(60, 0.4, 62, 0, 19.4, 15); box(50, 20, 0.6, 0, 9, 43)
  const booth = new THREE.MeshBasicMaterial({ color: '#ffcf96' })
  box(7, 1.1, 0.1, 0, 11.6, 42.6, booth)

  // curtains
  const drape = new THREE.PlaneGeometry(5.2, 13, 90, 1); const dp = drape.attributes.position
  for (let i = 0; i < dp.count; i++) dp.setZ(i, Math.sin(dp.getX(i) * 9) * 0.22 + Math.sin(dp.getX(i) * 4.1) * 0.12)
  drape.computeVertexNormals()
  const velvet = new THREE.MeshStandardMaterial({ color: '#7c0d1f', roughness: 0.92, side: THREE.DoubleSide })
  for (const s of [-1, 1]) { const d = new THREE.Mesh(drape, velvet); d.position.set(s * 16.6, 7.3, -2.6); scene.add(d) }

  // side wall fins
  const fins = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 13, 0.55), new THREE.MeshStandardMaterial({ color: '#3a221a', roughness: 0.75 }), 44)
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1), UP = new THREE.Vector3(0, 1, 0)
  for (let i = 0; i < 44; i++) { const s = i % 2 ? 1 : -1; M.compose(P.set(s * 23, 6.5, 0.5 + Math.floor(i / 2) * 1.9), Q.identity(), S); fins.setMatrixAt(i, M) }
  scene.add(fins)
  box(0.4, 18, 46, -23.6, 8, 21); box(0.4, 18, 46, 23.6, 8, 21)

  // trusses
  const tube = (len) => { const g = []; for (const [y, z] of [[0, 0], [0, 0.5], [0.5, 0], [0.5, 0.5]]) { const c = new THREE.CylinderGeometry(0.045, 0.045, len, 6); c.rotateZ(Math.PI / 2); c.translate(0, y, z); g.push(c) } const n = Math.round(len / 0.7); for (let i = 0; i < n; i++) { const c = new THREE.CylinderGeometry(0.022, 0.022, 0.78, 4); c.rotateZ(i % 2 ? 0.8 : -0.8); c.translate(-len / 2 + (i + 0.5) * (len / n), 0.25, i % 4 < 2 ? 0 : 0.5); g.push(c) } return mergeGeometries(g) }
  const trussGeo = tube(25)
  for (const [y, z] of [[12.2, -0.5], [12.4, -7.4]]) { const t = new THREE.Mesh(trussGeo, metal); t.position.set(0, y, z); scene.add(t) }

  // speaker hangs
  const spk = new THREE.InstancedMesh(new RoundedBoxGeometry(1.5, 0.5, 0.9, 2, 0.05), black, 16)
  for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2); Q.setFromEuler(new THREE.Euler(0.05 * k, s * -0.2, 0)); M.compose(P.set(s * 17.2, 12.4 - k * 0.55, 1.4 - k * k * 0.018), Q, S); spk.setMatrixAt(i, M) }
  scene.add(spk)

  /* ---------- portrait screens ---------- */
  const sideMats = [-1, 1].map((s) => {
    const t = texOf(drawSide(s < 0 ? ['LIVE', 'ON', 'STAGE'] : ['EVENTS', 'HOSTING', 'SOCIAL', 'VIDEO']))
    const m = new THREE.MeshBasicMaterial({ map: t, color: 0 })
    const p = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 6.3), m); p.position.set(s * 12.1, 5.7, -3); p.rotation.y = -s * 0.2; scene.add(p)
    const f = new THREE.Mesh(new THREE.BoxGeometry(4.45, 6.55, 0.2), metal); f.position.set(s * 12.1, 5.7, -3); f.rotation.y = -s * 0.2; f.translateZ(-0.13); scene.add(f)
    return m
  })
  if (person.photoStage) loadImage(person.photoStage).then((i) => { const m = sideMats[0]; drawCover(i, 800, 1200, m.map.image, 0.62); m.map.dispose(); m.map.needsUpdate = true }).catch(() => {})

  /* ---------- house: seats and people ---------- */
  const rows = small ? 12 : 16
  const seats = []
  for (let r = 0; r < rows; r++) {
    const R = 17.4 + r * 1.85, y = r * 0.31
    for (let k = -14; k <= 14; k++) { const x = k * 1.12; if (Math.abs(x) < 1.6) continue; const a = x / R; if (Math.abs(a) > 0.62) continue; seats.push([Math.sin(a) * R, y, -12 + Math.cos(a) * R, a, r]) }
  }
  const prof = []; for (let r = -1; r < rows + 4; r++) { prof.push(new THREE.Vector2(16.4 + r * 1.85 + 0.02, Math.max(0, r * 0.31)), new THREE.Vector2(18.2 + r * 1.85, Math.max(0, r * 0.31))) }
  const rake = new THREE.Mesh(new THREE.LatheGeometry(prof, 64, -0.85, 1.7), new THREE.MeshStandardMaterial({ color: '#1a1012', roughness: 0.95, side: THREE.DoubleSide }))
  rake.position.set(0, 0, -12); scene.add(rake)
  const back = new RoundedBoxGeometry(0.94, 0.95, 0.16, 2, 0.07); back.rotateX(0.14); back.translate(0, 0.84, 0.34)
  const seat = new RoundedBoxGeometry(0.88, 0.18, 0.72, 2, 0.06); seat.translate(0, 0.44, 0)
  const arm = new THREE.BoxGeometry(0.07, 0.6, 0.6); arm.translate(0.54, 0.38, 0.05)
  const seatGeo = mergeGeometries([back, seat, arm].map((g) => (g.index ? g.toNonIndexed() : g)))
  const seatMesh = new THREE.InstancedMesh(seatGeo, new THREE.MeshStandardMaterial({ color: '#8a0e23', roughness: 0.9 }), seats.length)
  seats.forEach((s, i) => { M.compose(P.set(s[0], s[1], s[2]), Q.setFromAxisAngle(UP, s[3]), S); seatMesh.setMatrixAt(i, M) })
  scene.add(seatMesh)

  const head = new THREE.SphereGeometry(0.165, 12, 9); head.scale(0.92, 1.12, 1); head.translate(0, 1.62, 0.02)
  const neck = new THREE.CylinderGeometry(0.07, 0.09, 0.2, 7); neck.translate(0, 1.42, 0.03)
  const torso = new THREE.CapsuleGeometry(0.21, 0.42, 4, 10); torso.scale(1.32, 1, 0.78); torso.translate(0, 1.02, 0.05)
  const body = [head, neck, torso]
  const armUp = (sx, lean) => { const g = new THREE.CapsuleGeometry(0.055, 0.62, 3, 6); g.rotateZ(sx * lean); g.translate(sx * 0.36, 1.66, -0.06); return g }
  const geos = [mergeGeometries(body), mergeGeometries([...body, armUp(-1, 0.12), armUp(1, 0.12)])]
  const crowd = new THREE.Group(); scene.add(crowd)
  const crowdU = { uT: shared.uT, uE: { value: 0 } }
  const crowdMat = new THREE.MeshStandardMaterial({ color: '#a99ca4', roughness: 0.8 })
  crowdMat.onBeforeCompile = (s) => { Object.assign(s.uniforms, crowdU); s.vertexShader = 'uniform float uT; uniform float uE;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n float ph = instanceMatrix[3].x * 2.7 + instanceMatrix[3].z * 1.9; transformed.x += sin(uT * 1.7 + ph) * .035 * position.y * uE; transformed.y += abs(sin(uT * 3.1 + ph)) * .05 * uE;') }
  const people = seats.filter((_, i) => rand(i) < 0.8), groups = [[], []]
  people.forEach((s, i) => groups[rand(i + 900) < 0.12 ? 1 : 0].push(s))
  const tint = new THREE.Color()
  groups.forEach((g, gi) => {
    const m = new THREE.InstancedMesh(geos[gi], crowdMat, g.length)
    g.forEach((s, i) => { const sc = 0.92 + rand(i + gi * 77) * 0.16; M.compose(P.set(s[0] + (rand(i + 5) - 0.5) * 0.16, s[1] - 0.12, s[2]), Q.setFromAxisAngle(UP, s[3] + (rand(i + 9) - 0.5) * 0.4), S.set(sc, sc, sc)); m.setMatrixAt(i, M); m.setColorAt(i, tint.setHSL(rand(i + 30), 0.18, 0.35 + rand(i + 60) * 0.4)) })
    m.frustumCulled = false; crowd.add(m)
  })
  S.set(1, 1, 1)

  // phone lights in the crowd
  const glow = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 16; i++) { const x = i / 16; r.addColorStop(x, `rgba(255,255,255,${(Math.pow(1 - x, 3.2) * 0.95 + (x < 0.07 ? 0.05 : 0)).toFixed(3)})`) }; g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c) })()
  const phonePos = people.filter((_, i) => rand(i + 400) < 0.34)
  const phoneGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(phonePos.flatMap((s, i) => [s[0] + 0.25, s[1] + 1.95 + rand(i) * 0.3, s[2] - 0.3]), 3))
  const phoneMat = new THREE.PointsMaterial({ map: glow, size: 1.25, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, color: '#e9f0ff' })
  const phones = new THREE.Points(phoneGeo, phoneMat); scene.add(phones)

  // dust in the light
  const dustN = small ? 120 : 320
  const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: dustN }, (_, i) => [(rand(i) - 0.5) * 28, 2 + rand(i + 1000) * 9, -8 + rand(i + 2000) * 30]).flat(), 3)), new THREE.PointsMaterial({ map: glow, size: 0.07, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }))
  scene.add(dust)

  /* ---------- moving lights ---------- */
  const beamGeo = new THREE.CylinderGeometry(0.1, 1.55, 17, 28, 1, true); beamGeo.translate(0, -8.5, 0)
  const headGeo = mergeGeometries([new THREE.CylinderGeometry(0.2, 0.26, 0.62, 12), new THREE.CylinderGeometry(0.28, 0.24, 0.12, 12).translate(0, -0.34, 0)])
  const fixtures = []
  const addFixture = (x, y, z, up, kind) => {
    const g = new THREE.Group(); g.position.set(x, y, z)
    g.add(new THREE.Mesh(headGeo, metal))
    const mat = new THREE.ShaderMaterial({ vertexShader: beamVert, fragmentShader: beamFrag, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uCol: { value: new THREE.Color() }, uI: { value: 0 }, uT: shared.uT } })
    g.add(new THREE.Mesh(beamGeo, mat))
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); sp.position.y = -0.45; g.add(sp)
    scene.add(g); fixtures.push({ g, mat, sp, up, kind, i: fixtures.length, x, lit: 0 })
  }
  const nTop = small ? 6 : 8
  for (let i = 0; i < nTop; i++) addFixture(-10.5 + (21 * i) / (nTop - 1), 11.9, -0.2, false, 'front')
  for (let i = 0; i < nTop - 2; i++) addFixture(-9 + (18 * i) / (nTop - 3), 12.1, -7.1, false, 'back')
  for (const x of [-11.4, -9.8, 9.8, 11.4]) addFixture(x, DECK + 0.4, -8.6, true, 'floor')

  /* ---------- props: ghost light and microphone ---------- */
  const ghost = new THREE.Group(); ghost.position.copy(GHOST); scene.add(ghost)
  const cyl = (r1, r2, h, y, m = metal, seg = 14) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m); c.position.y = y; return c }
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffd9a0' })
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), bulbMat); bulb.position.y = 1.98
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.21, 1), new THREE.MeshBasicMaterial({ color: '#2a2018', wireframe: true })); cage.position.y = 1.98
  const ghostGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: '#ffb866', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); ghostGlow.position.y = 1.98; ghostGlow.scale.setScalar(4.6)
  ghost.add(cyl(0.38, 0.42, 0.06, 0.03), cyl(0.025, 0.025, 1.8, 0.93), bulb, cage, ghostGlow)
  const mic = new THREE.Group(); mic.position.set(0.55, DECK, -3.4); scene.add(mic)
  const capsule = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), new THREE.MeshStandardMaterial({ color: '#8a8a92', roughness: 0.35, metalness: 0.9 })); capsule.position.set(0, 1.62, 0.1)
  const handle = cyl(0.036, 0.022, 0.2, 1.53); handle.position.z = 0.04; handle.rotation.x = 0.55
  mic.add(cyl(0.2, 0.22, 0.035, 0.018), cyl(0.013, 0.013, 1.46, 0.75), handle, capsule)

  // follow spot at the back of the house
  const spotFlare = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, fog: false })); spotFlare.position.set(0, 11.7, 42.2); scene.add(spotFlare)

  /* ---------- real lights ---------- */
  const hemi = new THREE.HemisphereLight('#ffd9b8', '#2a1014', 0.1); scene.add(hemi)
  const wallLight = new THREE.PointLight('#fff', 0, 60, 1.15); wallLight.position.set(0, 7.2, -5.5); scene.add(wallLight)
  const ghostLight = new THREE.PointLight('#ffb866', 0, 46, 1.3); ghostLight.position.set(0, DECK + 2, -2.1); scene.add(ghostLight)
  const rimA = new THREE.SpotLight('#fff', 0, 60, 0.9, 0.8, 0.9); rimA.position.set(-9, 12, -6); rimA.target.position.set(4, 1, 16); scene.add(rimA, rimA.target)
  const rimB = new THREE.SpotLight('#fff', 0, 60, 0.9, 0.8, 0.9); rimB.position.set(9, 12, -6); rimB.target.position.set(-4, 1, 16); scene.add(rimB, rimB.target)
  const front = new THREE.SpotLight('#fff', 0, 70, 0.42, 0.7, 0.7); front.position.set(0, 13, 24); front.target.position.set(0, 2, -4); scene.add(front, front.target)

  /* ---------- post ---------- */
  let composer = null, bloom = null
  if (!small) {
    composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 }))
    composer.addPass(new RenderPass(scene, camera))
    bloom = new UnrealBloomPass(new THREE.Vector2(2, 2), 0.2, 0.6, 0.92); composer.addPass(bloom)
    composer.addPass(new OutputPass())
  }

  /* ---------- state ---------- */
  let vw = 1, vh = 1, dpr = Math.min(window.devicePixelRatio || 1, small ? 1.6 : 1.5), look = looks.dark, cur = null, key = 'black'
  const pointer = { x: 0, y: 0, sx: 0, sy: 0, on: 0 }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), hit = new THREE.Vector3()
  const deckPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -DECK), wallPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -WALL.z)
  const avg = { value: new THREE.Color('#c4122a') }, colA = new THREE.Color('#fff'), colB = new THREE.Color('#fff'), white = new THREE.Color('#fff'), tmp = new THREE.Color()

  const show = (k, instant) => {
    if (k === key) return
    key = k
    // if a change is already running, finish it from whichever side is most visible
    if (shared.uMix.value > 0.5) shared.tA.value = shared.tB.value
    shared.tB.value = eventTex(k); shared.uMix.value = instant ? 1 : 0
  }
  const resize = () => {
    vw = canvas.clientWidth || window.innerWidth; vh = canvas.clientHeight || window.innerHeight
    renderer.setPixelRatio(dpr); renderer.setSize(vw, vh, false)
    if (composer) { composer.setPixelRatio(dpr); composer.setSize(vw, vh); bloom.resolution.set(vw / 2, vh / 2) }
    camera.aspect = vw / vh
  }

  let slow = 0, frames = 0
  function frame(target, dt, t) {
    look = target
    const k = cur && !target.cut ? 1 - Math.exp(-dt * (target.ease ?? 4.2)) : 1
    cur = blendLooks(cur || target, target, k)
    const L = cur
    show(target.wall, reduced)
    shared.uMix.value = Math.min(1, shared.uMix.value + dt / 0.75)
    shared.uT.value = reduced ? 0 : t

    // colour of the rig follows the current event
    const ev = events.find((e) => e.id === target.wall)
    const kc = 1 - Math.exp(-dt * 3)
    colA.lerp(tmp.set(ev ? ev.lights[0] : target.gelA), kc); colB.lerp(tmp.set(ev ? ev.lights[1] : target.gelB), kc)
    avg.value.lerp(tmp.set(ev ? ev.lights[0] : target.gelA), kc)

    // camera
    pointer.sx += (pointer.x - pointer.sx) * (1 - Math.exp(-dt * 3)); pointer.sy += (pointer.y - pointer.sy) * (1 - Math.exp(-dt * 3))
    const p = clamp((camera.aspect - 0.55) / 0.9), mix = (a, b) => a + (b - a) * p
    const drift = reduced ? 0 : 1
    camera.position.set(mix(L.pp[0], L.pos[0]) + pointer.sx * L.sway + Math.sin(t * 0.22) * 0.12 * drift, mix(L.pp[1], L.pos[1]) - pointer.sy * L.sway * 0.4 + Math.sin(t * 0.31) * 0.05 * drift, mix(L.pp[2], L.pos[2]))
    camera.fov = mix(L.pfov, L.fov)
    camera.lookAt(mix(L.pl[0], L.look[0]) + pointer.sx * L.sway * 0.4, mix(L.pl[1], L.look[1]), mix(L.pl[2], L.look[2]))
    const ox = -mix(L.ps[0], L.shift[0]) * vw, oy = mix(L.ps[1], L.shift[1]) * vh
    camera.setViewOffset(vw, vh, ox, oy, vw, vh)
    camera.updateMatrixWorld()

    // light levels
    shared.uOn.value = L.on; shared.uGain.value = L.gain; shared.uHouse.value = L.house; shared.uGhost.value = L.ghost
    shared.uWash.value.copy(colA).multiplyScalar(L.rig * 0.35)
    hemi.intensity = 0.12 + L.house * 2.2 + L.rig * 0.1
    wallLight.color.copy(avg.value); wallLight.intensity = L.on * L.gain * L.spill * 46
    const flick = reduced ? 1 : 0.96 + Math.sin(t * 13) * 0.02 + Math.sin(t * 7.3) * 0.02
    ghostLight.intensity = L.ghost * 15 * flick; ghostGlow.material.opacity = L.ghost * flick; bulbMat.color.set('#ffd9a0').multiplyScalar(0.1 + L.ghost * 1.6); ghost.visible = L.ghost > 0.02 || L.ghostProp > 0.5
    rimA.color.copy(colA); rimB.color.copy(colB); rimA.intensity = rimB.intensity = L.rig * L.spill * 150
    front.intensity = L.front * 260
    lipMat.color.copy(colA).multiplyScalar(0.04 + L.rig * 0.9)
    velvet.emissive.copy(velvet.color).multiplyScalar(0.02 + L.rig * 0.1)
    booth.color.set('#ffcf96').multiplyScalar(0.25 + L.house * 0.3)
    sideMats.forEach((m) => m.color.setScalar(L.side))
    crowd.position.y = -(1 - L.crowd) * 1.9; crowd.visible = L.crowd > 0.01; crowdU.uE.value = L.energy * (reduced ? 0 : 1)
    phoneMat.opacity = L.phones; phones.visible = L.phones > 0.01
    dust.position.y = reduced ? 0 : Math.sin(t * 0.1) * 0.5; dust.position.x = reduced ? 0 : Math.sin(t * 0.07) * 0.8; dust.material.opacity = 0.08 + L.rig * 0.4
    spotFlare.material.opacity = L.flare; spotFlare.scale.setScalar(6 + L.flare * 12)
    if (scene.fog) scene.fog.color.copy(colA).multiplyScalar(0.012 + L.rig * 0.012)

    // moving heads
    const n = fixtures.length
    for (const f of fixtures) {
      const c = f.kind === 'floor' ? fixtures.length - 1 - f.i : f.i
      const on = ss(c / n, c / n + 0.05, L.strike) // fixtures strike one after another
      const side = f.x / 11, wob = reduced ? 0 : Math.sin(t * L.speed + f.i * 0.9)
      const pan = f.up ? -side * 0.34 + wob * 0.14 : side * L.spread + wob * L.sweep
      const tilt = f.up ? 0.34 + wob * 0.1 : (f.kind === 'back' ? L.tilt + 0.15 : L.tilt) + (reduced ? 0 : Math.cos(t * L.speed * 0.8 + f.i) * L.sweep * 0.4)
      f.g.rotation.set(f.up ? Math.PI - tilt * 0.4 : -tilt, 0, f.up ? -pan : pan)
      const I = on * L.rig, col = f.i % 2 ? colB : colA
      f.mat.uniforms.uCol.value.copy(col); f.mat.uniforms.uI.value = I * (small ? 0.34 : 0.26)
      f.sp.material.color.copy(col).lerp(white, 0.4); f.sp.material.opacity = Math.min(1, I); f.sp.scale.setScalar(0.5 + I * 1.5)
      f.g.children[1].visible = I > 0.004
    }

    // the pointer runs the follow spot
    ndc.set(pointer.x + ox / vw * 0, -pointer.y); ray.setFromCamera(ndc, camera)
    const r = ray.ray; let ok = r.intersectPlane(deckPlane, hit) && hit.z > WALL.z && hit.z < 1.5 && Math.abs(hit.x) < 14.5
    if (!ok) ok = !!r.intersectPlane(wallPlane, hit) && hit.y > DECK && hit.y < 12 && Math.abs(hit.x) < 12
    pointer.on += ((ok && pointer.live ? 1 : 0) - pointer.on) * (1 - Math.exp(-dt * 6))
    if (ok) shared.uSpot.value.lerp(hit, 1 - Math.exp(-dt * 9))
    shared.uSpotI.value = pointer.on * L.follow

    if (composer) composer.render(dt); else renderer.render(scene, camera)

    // step the resolution down if the device struggles
    frames++
    if (dt > 0.024 && dt < 0.2) slow++
    if (frames >= 90) { if (slow > 45 && dpr > 0.8) { dpr = Math.max(0.75, dpr - 0.25); resize() } frames = slow = 0 }
  }

  const onPointer = (e) => { pointer.x = (e.clientX / window.innerWidth) * 2 - 1; pointer.y = (e.clientY / window.innerHeight) * 2 - 1; pointer.live = e.pointerType !== 'touch' }
  window.addEventListener('pointermove', onPointer, { passive: true })
  resize()
  // draw event posters in idle time so scrolling never waits for them
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200))
  const queue = events.map((e) => e.id); const warm = () => { const id = queue.shift(); if (!id) return; renderer.initTexture(eventTex(id)); idle(warm) }; idle(warm)

  return {
    frame, resize,
    dispose() { window.removeEventListener('pointermove', onPointer); composer?.dispose(); renderer.dispose() },
    get look() { return look },
    gl: renderer.getContext(), info: renderer.info,
  }
}
