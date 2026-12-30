/* A "look" is what a lighting designer calls one saved state of the stage.
   pos / look / fov / shift: camera for wide screens.  pp / pl / pfov / ps: for phones.
   shift moves the picture: + is right / up, as a fraction of the screen. */
const base = {
  wall: 'name', gelA: '#ff5a5a', gelB: '#ffe9dc',
  pos: [0, 5.2, 21.5], look: [0, 5.4, -10], fov: 40, shift: [0, 0.13],
  pp: [0, 6.2, 25], pl: [0, 5.2, -10], pfov: 62, ps: [0, 0.2],
  on: 1, gain: 0.95, side: 0.8, house: 0, ghost: 0, ghostProp: 0, strike: 1, rig: 1, front: 0.2, spill: 1,
  crowd: 1, energy: 0.5, phones: 0, flare: 0, follow: 1, sway: 0.7,
  spread: 0.5, sweep: 0.16, tilt: 0.42, speed: 0.5,
}
const L = (o) => ({ ...base, ...o })

export const looks = {
  dark: L({ wall: 'black', pos: [0, 8.4, 36], look: [0, 3.9, -4], pp: [0, 9, 38], pl: [0, 4, -4], ps: [0, 0], on: 0, side: 0, ghost: 1, strike: 0, rig: 0, front: 0, crowd: 0, energy: 0, follow: 0.25, sway: 0.4, shift: [0, 0] }),
  hero: L({}),
  heroOut: L({ pos: [0, 4.4, 11], look: [0, 5.6, -10], fov: 44, pp: [0, 5.4, 16], sway: 0.4 }),
  // two waypoints so the camera walks round the side of the stage instead of spinning
  viaIn: L({ pos: [-8.6, 4.4, 1.5], look: [1, 3.8, -4], fov: 50, pp: [-7, 4.4, 2], pl: [1, 3.8, -4], pfov: 64, side: 0, energy: 0.6, follow: 0 }),
  viaOut: L({ pos: [8.6, 4.6, 1.5], look: [-1, 4.4, -5], fov: 50, pp: [7, 4.6, 2], pl: [-1, 4.4, -5], pfov: 64, side: 0, energy: 0.6, follow: 0 }),
  hosting: L({ wall: 'name', pos: [0.2, 3.25, -7.2], look: [0, 3.2, 22], fov: 52, shift: [0, 0], pp: [0.2, 3.3, -7], pl: [0, 3.2, 22], pfov: 66, ps: [0, 0.12], gelA: '#ffd2a6', gelB: '#ff7a5a', front: 0.9, spill: 0.3, phones: 1, flare: 1, energy: 0.3, sway: 0.3, spread: 0.5, tilt: -0.1, rig: 0.6, on: 0.9, gain: 0.7, follow: 0 }),
  about: L({ wall: 'name', pos: [-13, 9.5, 30], look: [3, 3, 0], fov: 46, shift: [0, 0.06], pp: [-6, 9.5, 31], pl: [0, 3, 0], ps: [0, 0.12], gelA: '#ffd2a6', gelB: '#ffd2a6', house: 1.9, crowd: 0, energy: 0, rig: 0.1, on: 1, gain: 0.6, side: 0.6, follow: 0.6, sway: 0.5, sweep: 0 }),
  contact: L({ wall: 'black', pos: [-1.4, 3.6, 13], look: [0, 3.2, -4], fov: 40, shift: [-0.065, 0], pp: [0, 3.6, 15], pl: [0, 3.2, -4], pfov: 60, ps: [0, 0.22], on: 0, side: 0, ghost: 1, strike: 0, rig: 0, front: 0, crowd: 0, energy: 0, follow: 0.5, gelA: '#ffb060', gelB: '#ffb060' }),
}

// A different camera seat for every event
const shots = [
  { pos: [-5.5, 4.6, 15], look: [0, 6, -10], fov: 42 },
  { pos: [6.5, 3.4, 9.5], look: [0, 6.2, -10], fov: 50 },
  { pos: [-1.5, 6.6, 10.5], look: [0, 6.4, -10], fov: 46 },
  { pos: [-9, 8.6, 13.5], look: [0, 5.9, -10], fov: 42 },
  { pos: [2, 2.9, 7], look: [0, 6.6, -10], fov: 56 },
  { pos: [8, 7.6, 15], look: [0, 6, -10], fov: 41 },
  { pos: [-4, 3.6, 10], look: [0, 6.3, -10], fov: 49 },
]
const rigs = [
  { spread: 0.75, sweep: 0.1, tilt: 0.25, speed: 0.4 }, { spread: 0.2, sweep: 0.3, tilt: 0.55, speed: 0.9 },
  { spread: -0.5, sweep: 0.1, tilt: 0.4, speed: 0.7 }, { spread: 0.55, sweep: 0.22, tilt: 0.7, speed: 0.6 },
  { spread: 0, sweep: 0.05, tilt: 0.3, speed: 0.4 }, { spread: 0.9, sweep: 0.12, tilt: 0.5, speed: 0.35 },
  { spread: -0.35, sweep: 0.25, tilt: 0.6, speed: 0.8 },
]
export const eventLook = (id, i) => L({ wall: id, ...shots[i % shots.length], ...rigs[i % rigs.length], shift: [0.17, 0.04], pp: [((i % 3) - 1) * 1.6, 5.6, 24.5], pl: [0, 6, -10], ps: [0, 0.27], gain: 0.92, side: 0, energy: 0.8, sway: 0.5, rig: 0.9 })

export function blendLooks(a, b, k) {
  if (k >= 1) return { ...b }
  const o = {}
  for (const key in b) {
    const x = a[key], y = b[key]
    if (typeof y === 'number') o[key] = (x ?? y) + (y - (x ?? y)) * k
    else if (Array.isArray(y)) o[key] = y.map((v, i) => x[i] + (v - x[i]) * k)
    else o[key] = k < 0.5 && x !== undefined ? x : y
  }
  return o
}
