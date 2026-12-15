// Browser adaptation of the scene in hooks/register.tsx.
(() => {
  function buildStars(count, minR, spread, seedStart) {
    let seed = seedStart
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const parts = []
    for (let i = 0; i < count; i++) {
      const x = Math.round(rand() * 1600)
      const y = Math.round(rand() * 1000)
      const r = (minR + rand() * spread).toFixed(2)
      const o = (0.25 + rand() * 0.6).toFixed(2)
      const tw = i % 9 === 0 ? ` class="tw t${i % 3}"` : ''
      const fill = i % 11 === 0 ? '#bcd3ff' : '#ffffff'
      parts.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${o}"${tw}/>`)
    }
    const layer = parts.join('')
    return `${layer}<g transform="translate(1600 0)">${layer}</g>`
  }

  function buildDust() {
    let seed = 3
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const parts = []
    for (let i = 0; i < 26; i++) {
      const a = rand() * Math.PI * 2
      const rad = 150 + rand() * 170
      const x = (Math.cos(a) * rad).toFixed(1)
      const y = (Math.sin(a) * rad).toFixed(1)
      const r = (1.3 + rand() * 1.8).toFixed(2)
      const o = (0.55 + rand() * 0.45).toFixed(2)
      parts.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd9ad" opacity="${o}"/>`)
    }
    return parts.join('')
  }

  const FAR_STARS = buildStars(110, 0.4, 0.6, 7)
  const NEAR_STARS = buildStars(40, 0.9, 0.9, 91)
  const DUST_A = buildDust()

  const STYLE = `
.tw{animation:tw 6s ease-in-out infinite}
.t1{animation-duration:8s}
.t2{animation-duration:11s}
@keyframes tw{0%,100%{opacity:.9}50%{opacity:.25}}
.pr{animation:pr 4s ease-in-out infinite}
@keyframes pr{0%,100%{stroke-opacity:.8}50%{stroke-opacity:1}}
.f1{animation:f1 13s linear infinite}
.f2{animation:f2 10s linear infinite}
.f3{animation:f3 8s linear infinite}
.f4{animation:f4 7s linear infinite}
.f5{animation:f5 10s linear infinite}
.f6{animation:f6 8s linear infinite}
@keyframes f1{to{stroke-dashoffset:-316}}
@keyframes f2{to{stroke-dashoffset:-400}}
@keyframes f3{to{stroke-dashoffset:-272}}
@keyframes f4{to{stroke-dashoffset:-224}}
@keyframes f5{to{stroke-dashoffset:-248}}
@keyframes f6{to{stroke-dashoffset:-264}}
.hs{opacity:0;animation:hs 9s linear infinite}
.hs2{opacity:0;animation:hs 13s linear 4s infinite}
@keyframes hs{0%{transform:translateX(0);opacity:0}25%{opacity:1}45%{opacity:.9}80%{opacity:.3}100%{transform:translateX(560px);opacity:0}}
.far{animation:pan 260s linear infinite}
.near{animation:pan 130s linear infinite}
@keyframes pan{to{transform:translateX(-1600px)}}

.sh{opacity:0}
.sL{animation-name:shootL;animation-timing-function:linear;animation-iteration-count:infinite}
.sR{animation-name:shootR;animation-timing-function:linear;animation-iteration-count:infinite}
@keyframes shootL{0%{opacity:0;transform:translate(0,0)}1%{opacity:.9}4%{opacity:0;transform:translate(-460px,230px)}100%{opacity:0;transform:translate(-460px,230px)}}
@keyframes shootR{0%{opacity:0;transform:translate(0,0)}1%{opacity:.85}4%{opacity:0;transform:translate(460px,200px)}100%{opacity:0;transform:translate(460px,200px)}}
.orb{animation:orb 40s linear infinite}
.orb2{animation:orb 65s linear infinite reverse}
@keyframes orb{to{transform:rotate(360deg)}}
.clouds{animation:drift 75s ease-in-out infinite alternate}
@keyframes drift{to{transform:translate(160px,-100px) scale(1.12)}}
@media (prefers-reduced-motion: reduce){svg *{animation:none !important}}
.fit{transform-origin:1250px 280px;transform:scale(1.3);opacity:.85}
@media (max-aspect-ratio: 1/1){.fit{transform:translate(-370px,0) scale(.9)}}
@media (max-aspect-ratio: 3/5){.fit{transform:translate(-420px,0) scale(.72)}}
  `

  const HOLE = `
<path d="M205 212 A135 132 0 0 1 475 212 L440 212 A100 100 0 0 0 240 212 Z" fill="url(#eh-arc)" opacity=".5" filter="url(#eh-b22)"/>
<path class="arc" d="M214 212 A126 124 0 0 1 466 212 L444 212 A104 104 0 0 0 236 212 Z" fill="url(#eh-arc)" filter="url(#eh-b8)"/>
<g fill="none" stroke="#fff8ee" stroke-linecap="round" opacity=".6">
<path class="f5" d="M222 212 A118 116 0 0 1 458 212" stroke-width="1.2" stroke-dasharray="50 18 26 30"/>
<path class="f6" d="M230 212 A110 108 0 0 1 450 212" stroke-width=".9" stroke-dasharray="34 22 60 16"/>
</g>
<path d="M246 224 A94 70 0 0 0 434 224" fill="none" stroke="#ffd9b0" stroke-width="6" filter="url(#eh-b3)" opacity=".75"/>
<path d="M250 224 A90 66 0 0 0 430 224" fill="none" stroke="#fff4e6" stroke-width="1.4" filter="url(#eh-b1)" opacity=".8"/>
<circle cx="340" cy="212" r="99" fill="none" stroke="#ffffff" stroke-width="4" filter="url(#eh-b3)" opacity=".7"/>
<circle class="pr" cx="340" cy="212" r="98.5" fill="none" stroke="#fffaf2" stroke-width="1.3"/>
<circle cx="340" cy="212" r="97" fill="#000000"/>
<ellipse cx="340" cy="216" rx="345" ry="50" fill="url(#eh-disk)" opacity=".4" filter="url(#eh-b22)"/>
<ellipse cx="340" cy="216" rx="325" ry="14" fill="url(#eh-disk)" filter="url(#eh-b8)"/>
<ellipse cx="340" cy="216" rx="305" ry="4.5" fill="url(#eh-disk)" filter="url(#eh-b1)"/>
<g fill="none" stroke="#fff4e2" stroke-linecap="round" opacity=".5">
<ellipse class="f1" cx="340" cy="213" rx="300" ry="8" stroke-width=".8" stroke-dasharray="70 26 18 44"/>
<ellipse class="f2" cx="340" cy="219" rx="270" ry="7" stroke-width=".7" stroke-dasharray="40 50 90 20"/>
<ellipse class="f3" cx="340" cy="211" rx="230" ry="5" stroke-width=".6" stroke-dasharray="30 18 54 34"/>
<ellipse class="f4" cx="340" cy="221" rx="200" ry="4" stroke-width=".5" stroke-dasharray="22 40 36 14"/>
</g>
<ellipse class="hs" cx="60" cy="216" rx="26" ry="4" fill="url(#eh-hot)" filter="url(#eh-b3)"/>
<ellipse class="hs2" cx="80" cy="214" rx="18" ry="3" fill="url(#eh-hot)" filter="url(#eh-b3)"/>
  `

  const DEFS = `<defs>
<radialGradient id="eh-blue"><stop stop-color="#324d8c" stop-opacity=".44"/><stop offset="1" stop-color="#324d8c" stop-opacity="0"/></radialGradient>
<radialGradient id="eh-violet"><stop stop-color="#583879" stop-opacity=".42"/><stop offset="1" stop-color="#583879" stop-opacity="0"/></radialGradient>
<filter id="eh-b1" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="1"/></filter>
<filter id="eh-b3" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="eh-b8" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="eh-b22" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="22"/></filter>
<filter id="eh-b50" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="50"/></filter>
<linearGradient id="eh-disk" x1="0" x2="1"><stop offset="0" stop-color="#6a2e0e" stop-opacity="0"/><stop offset=".1" stop-color="#b8622c"/><stop offset=".28" stop-color="#ffe2bc"/><stop offset=".4" stop-color="#ffffff"/><stop offset=".58" stop-color="#ffd8a8"/><stop offset=".8" stop-color="#c06a32"/><stop offset="1" stop-color="#4a200a" stop-opacity="0"/></linearGradient>
<linearGradient id="eh-arc" x1="0" x2="1"><stop offset="0" stop-color="#fff7ea"/><stop offset=".45" stop-color="#ffe3c0"/><stop offset="1" stop-color="#d08646"/></linearGradient>
<radialGradient id="eh-halo"><stop offset=".25" stop-color="#ffb46a" stop-opacity=".25"/><stop offset="1" stop-color="#ffb46a" stop-opacity="0"/></radialGradient>
<linearGradient id="eh-trailL" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#bcd3ff" stop-opacity="0"/></linearGradient>
<linearGradient id="eh-trailR" x1="1" x2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#bcd3ff" stop-opacity="0"/></linearGradient>
<radialGradient id="eh-hot"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffd9a8" stop-opacity="0"/></radialGradient>
</defs>`

  const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMin slice">
  ${DEFS}
<rect x="0" y="0" width="1600" height="1000" fill="#020306"/>
<g class="clouds" opacity=".65">
<ellipse cx="440" cy="450" rx="560" ry="380" fill="url(#eh-blue)"/>
<ellipse cx="1160" cy="700" rx="670" ry="320" fill="url(#eh-violet)"/>
</g>
<g class="far">${FAR_STARS}</g>
<g class="near">${NEAR_STARS}</g>
<line class="sh sL" style="animation-duration:47s;animation-delay:0s" x1="1300" y1="90" x2="1450" y2="15" stroke="url(#eh-trailL)" stroke-width="1.8" stroke-linecap="round"/>
<line class="sh sR" style="animation-duration:53s;animation-delay:8s" x1="180" y1="120" x2="30" y2="55" stroke="url(#eh-trailR)" stroke-width="1.8" stroke-linecap="round"/>
<line class="sh sL" style="animation-duration:61s;animation-delay:17s" x1="820" y1="300" x2="970" y2="225" stroke="url(#eh-trailL)" stroke-width="1.8" stroke-linecap="round"/>
<line class="sh sR" style="animation-duration:43s;animation-delay:25s" x1="600" y1="620" x2="450" y2="555" stroke="url(#eh-trailR)" stroke-width="1.8" stroke-linecap="round"/>
<line class="sh sL" style="animation-duration:57s;animation-delay:33s" x1="1480" y1="560" x2="1630" y2="485" stroke="url(#eh-trailL)" stroke-width="1.8" stroke-linecap="round"/>
<line class="sh sR" style="animation-duration:67s;animation-delay:41s" x1="1000" y1="80" x2="850" y2="15" stroke="url(#eh-trailR)" stroke-width="1.8" stroke-linecap="round"/>
<g class="fit"><g transform="translate(910 68)">
<circle class="halo" cx="340" cy="212" r="240" fill="url(#eh-halo)" filter="url(#eh-b50)"/>
<g transform="translate(340 214) scale(1 .16)"><g class="orb">${DUST_A}</g><g class="orb2" transform="rotate(40)">${DUST_A}</g></g>
<g class="bh">${HOLE}</g>
</g></g>
</svg>`


  const host = document.createElement('div')
  host.setAttribute('aria-hidden', 'true')
  host.id = 'event-horizon-backdrop'
  const shadow = host.attachShadow({ mode: 'open' })
  const sheet = new CSSStyleSheet()
  const svg = new DOMParser().parseFromString(SCENE, 'image/svg+xml').documentElement
  // Convert the six meteor timing declarations into stylesheet rules.
  const meteorTiming = [...svg.querySelectorAll('.sh')].map((line, i) => {
    const name = `meteor-${i}`
    line.classList.add(name)
    const timing = line.getAttribute('style')
    line.removeAttribute('style')
    return `.${name}{${timing}}`
  }).join('\n')
  sheet.replaceSync(`
    :host { position: fixed !important; inset: 0 !important; z-index: -1 !important;
      pointer-events: none !important; display: block !important; }
    svg { width: 100%; height: 100%; display: block;
      filter: brightness(var(--event-horizon-brightness, 1)); }
    ${STYLE}
    ${meteorTiming}
  `)
  shadow.adoptedStyleSheets = [sheet]
  shadow.append(svg)
  document.documentElement.classList.add('event-horizon')
  document.body.prepend(host)

  let speed = 1
  let brightness = 0.85
  function updateScene() {
    const active = !document.hidden && speed > 0
    host.style.setProperty('--event-horizon-brightness', brightness)
    for (const animation of svg.getAnimations({ subtree: true })) {
      if (active) {
        animation.updatePlaybackRate(speed)
        animation.play()
      } else {
        animation.pause()
      }
    }
  }

  function applySettings(settings) {
    speed = typeof settings.speed === 'number' ? Math.min(2, Math.max(0, settings.speed)) : 1
    brightness = typeof settings.brightness === 'number' ? Math.min(1.25, Math.max(0.35, settings.brightness)) : 0.85
    updateScene()
  }

  chrome.storage.local.get(['speed', 'brightness']).then(applySettings)
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && ('speed' in changes || 'brightness' in changes)) {
      chrome.storage.local.get(['speed', 'brightness']).then(applySettings)
    }
  })
  document.addEventListener('visibilitychange', updateScene)
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', updateScene)
})()
