// Shared GLSL. The LED wall is 16 x 8 cabinets that switch over one by one.
export const WALL_FN = /* glsl */ `
uniform sampler2D tA; uniform sampler2D tB;
uniform float uMix; uniform float uOn; uniform float uGain;
float cabHash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
vec3 wallColor(vec2 uv){
  if(uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.) return vec3(0.);
  float h = cabHash(floor(uv * vec2(16., 8.)));
  float k = smoothstep(0., .22, uMix * 1.22 - h);
  vec3 c = mix(texture2D(tA, uv).rgb, texture2D(tB, uv).rgb, k);
  float edge = (k > 0. && k < 1.) ? .35 : 0.;
  float on = smoothstep(0., .1, uOn * 1.1 - h);
  return (c + edge * c) * on * uGain;
}`

export const wallVert = /* glsl */ `
varying vec2 vUv; varying vec3 vW;
void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`

export const wallFrag = /* glsl */ `
varying vec2 vUv; varying vec3 vW;
uniform vec3 uSpot; uniform float uSpotI;
${WALL_FN}
void main(){
  vec3 c = wallColor(vUv);
  // LED pixels, faded out before they can shimmer
  vec2 p = vUv * vec2(384., 192.); vec2 f = fract(p) - .5; float fw = max(fwidth(p.x), fwidth(p.y));
  float dotm = smoothstep(.62, .3, length(f)); c *= mix(dotm * 1.35, 1., smoothstep(.18, .5, fw));
  vec2 seam = abs(fract(vUv * vec2(16., 8.)) - .5); c *= 1. - .16 * step(.494, max(seam.x, seam.y));
  c += vec3(.010, .010, .013);
  float d = distance(vW, uSpot); c += vec3(1., .95, .86) * uSpotI * .16 * smoothstep(1.9, 1.3, d);
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

// Glossy stage deck: analytic reflection of the wall + pools of light
export const floorFrag = /* glsl */ `
varying vec3 vW; varying vec2 vUv;
uniform vec4 uWallRect; // cx, bottomY, width, height
uniform float uWallZ; uniform vec3 uSpot; uniform float uSpotI; uniform float uGhost; uniform vec3 uGhostP;
uniform vec3 uWash; uniform float uHouse;
${WALL_FN}
void main(){
  vec3 V = normalize(vW - cameraPosition);
  vec3 R = reflect(V, vec3(0., 1., 0.));
  vec3 col = vec3(.012, .011, .013);
  float t = (uWallZ - vW.z) / min(R.z, -1e-3);
  if(R.z < -.02 && t > 0.){
    vec3 h = vW + R * t; float spread = .004 + .03 * smoothstep(0., 14., t); vec3 acc = vec3(0.); float n = 0.;
    float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.98, 78.23))) * 43758.5) * .7 - .35;
    for(int i = -5; i <= 5; i++){ float o = (float(i) + j) * spread; vec2 uv = vec2((h.x + o * 3. - uWallRect.x) / uWallRect.z + .5, (h.y - uWallRect.y) / uWallRect.w + o * 1.6); acc += wallColor(uv); n += 1.; }
    float fres = mix(.2, .8, pow(1. - abs(V.y), 3.));
    col += acc / n * fres;
  }
  float g = distance(vW.xz, uGhostP.xz); col += vec3(1., .74, .42) * uGhost * (.5 / (1. + g * g * .55));
  float s = distance(vW, uSpot); col += vec3(1., .95, .86) * uSpotI * (.62 * smoothstep(1.75, 1.35, s) + .07 * smoothstep(4.5, 1., s));
  col += uWash * .1 + vec3(.05) * uHouse;
  // boards
  float b = smoothstep(.02, .0, abs(fract(vW.x * .8) - .5) - .488 + .5 - .5); col *= .93 + .07 * b;
  gl_FragColor = vec4(col, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

export const beamVert = /* glsl */ `
varying vec3 vN; varying vec3 vV; varying float vA; varying vec3 vW;
void main(){ vA = uv.y; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`
export const beamFrag = /* glsl */ `
varying vec3 vN; varying vec3 vV; varying float vA; varying vec3 vW;
uniform vec3 uCol; uniform float uI; uniform float uT;
void main(){
  float rim = pow(abs(dot(normalize(vN), normalize(vV))), 2.4);
  float fall = pow(vA, 1.7);
  float haze = .78 + .22 * sin(vW.x * .7 + uT * .35) * sin(vW.y * .9 - uT * .5 + vW.z * .4);
  float near = smoothstep(.5, 4., distance(vW, cameraPosition));
  gl_FragColor = vec4(uCol * uI * rim * fall * haze * near, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
