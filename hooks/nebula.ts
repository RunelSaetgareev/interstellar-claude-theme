import { shader, buffer, picture, scene, time, size, vec2, vec3, vec4, fract, sin, cos, dot, floor, mix, smoothstep, exp, length, max, clamp, range } from 'claude-code/shader'

function hash(q: vec2): number {
  return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453)
}

function noise(q: vec2): number {
  const i = vec2(floor(q))
  const f = vec2(fract(q))
  const u = vec2(f * f * (3 - 2 * f))
  const a = hash(i)
  const b = hash(vec2(i + vec2(1, 0)))
  const c = hash(vec2(i + vec2(0, 1)))
  const d = hash(vec2(i + vec2(1, 1)))
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y)
}

function fbm(q: vec2): number {
  let v = 0
  let amp = 0.5
  let x = q
  for (const _ of range(5)) {
    v = v + amp * noise(x)
    x = vec2(x * 2.03 + 17.0)
    amp = amp * 0.5
  }
  return v
}

function blob(pt: vec2, c: vec2, r: number): number {
  const d = length(pt - c) / r
  return exp(-d * d)
}

const clouds = buffer({ scale: 0.25 }, p => {
  const t = time
  const pt = vec2(p.uv * size)
  const n = fbm(vec2(pt / 420 + vec2(t * 0.004, t * 0.002)))
  const n2 = fbm(vec2(pt / 230 - vec2(t * 0.003, 0)))
  const wisps = smoothstep(0.42, 0.9, n * 0.75 + n2 * 0.45)
  const r = max(size.x, size.y) * 0.32

  const b1 = blob(pt, vec2(size.x * (0.25 + 0.2 * sin(t * 0.011)), size.y * (0.3 + 0.18 * cos(t * 0.013))), r) * (0.5 + 0.5 * sin(t * 0.017))
  const b2 = blob(pt, vec2(size.x * (0.7 + 0.2 * cos(t * 0.009 + 2)), size.y * (0.75 + 0.15 * sin(t * 0.012 + 1))), r) * (0.5 + 0.5 * sin(t * 0.014 + 2.1))
  const b3 = blob(pt, vec2(size.x * (0.82 + 0.12 * sin(t * 0.008 + 4)), size.y * (0.25 + 0.2 * cos(t * 0.01 + 3))), r) * (0.5 + 0.5 * sin(t * 0.012 + 4.2))
  const b4 = blob(pt, vec2(size.x * (0.15 + 0.15 * cos(t * 0.01 + 5)), size.y * (0.78 + 0.15 * sin(t * 0.008 + 2))), r) * (0.5 + 0.5 * sin(t * 0.016 + 5.3))

  const color = vec3(0.16, 0.22, 0.55) * b1 + vec3(0.34, 0.14, 0.44) * b2 + vec3(0.08, 0.28, 0.36) * b3 + vec3(0.3, 0.12, 0.4) * b4
  return vec4(color * wisps * 0.55, 1)
})

const out = picture(p => {
  const sc = scene.sample(p.uv)
  const nb = clouds.sample(p.uv).rgb
  const lum = max(sc.r, max(sc.g, sc.b))
  return vec4(sc.rgb + nb * (1 - clamp(lum * 1.6, 0, 1)), 1)
})

export default shader({ fps: 30, passes: [clouds, out] })
