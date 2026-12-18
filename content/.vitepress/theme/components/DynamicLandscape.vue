<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useData } from 'vitepress'

const { isDark } = useData()
const canvasRef = ref(null)
const isPlaying = ref(true)
const multiMode = ref(true)
const phaseLabel = ref('3 dynamic peaks — actors dividing and uniting into swarms')

let rafId = null
let resizeObs = null
let simTime = 0
let lastTs = 0
let manualPeak = null

const GRID = 28
const AGENT_COUNT = 128

const SWARM_COLORS_LIGHT = ['#1d63c6', '#0f766e', '#b45309', '#be123c']
const SWARM_COLORS_DARK = ['#60a5fa', '#2dd4bf', '#fbbf24', '#fb7185']

const agents = Array.from({ length: AGENT_COUNT }, (_, i) => {
  const angle = (i / AGENT_COUNT) * Math.PI * 2
  const r = 0.14 + (i % 8) * 0.048
  return {
    x: 0.5 + Math.cos(angle) * r,
    y: 0.5 + Math.sin(angle) * r,
    vx: (Math.random() - 0.5) * 0.004,
    vy: (Math.random() - 0.5) * 0.004,
    cluster: i % 3
  }
})

function getPeaks(t) {
  const c = t * 0.24
  if (!multiMode.value) {
    const p1 = {
      id: 0,
      x: 0.5 + 0.22 * Math.cos(c * 0.55),
      y: 0.5 + 0.2 * Math.sin(c * 0.42),
      h: 0.35 + 0.72 * (0.5 + 0.5 * Math.sin(c)),
      sigma: 0.165
    }
    const list = [p1]
    if (manualPeak && manualPeak.h > 0.04) list.push(manualPeak)
    return list
  }

  // Three staggered dynamic peaks that rise, drift, dissolve, and pull actors into shifting swarms
  const p1 = {
    id: 0,
    x: 0.27 + 0.11 * Math.cos(c * 0.52),
    y: 0.34 + 0.12 * Math.sin(c * 0.41),
    h: 0.12 + 0.92 * Math.max(0, Math.sin(c)),
    sigma: 0.135
  }
  const p2 = {
    id: 1,
    x: 0.73 + 0.1 * Math.sin(c * 0.47 + 0.9),
    y: 0.33 + 0.12 * Math.cos(c * 0.39 + 0.5),
    h: 0.12 + 0.92 * Math.max(0, Math.sin(c + (Math.PI * 2) / 3)),
    sigma: 0.135
  }
  const p3 = {
    id: 2,
    x: 0.5 + 0.15 * Math.cos(c * 0.44 + 2.1),
    y: 0.73 + 0.09 * Math.sin(c * 0.5 + 1.4),
    h: 0.12 + 0.92 * Math.max(0, Math.sin(c + (Math.PI * 4) / 3)),
    sigma: 0.14
  }
  const list = [p1, p2, p3]
  if (manualPeak && manualPeak.h > 0.04) {
    list.push(manualPeak)
  }
  return list
}

function evalHeight(x, y, peaks) {
  let z = 0
  for (const p of peaks) {
    const dx = x - p.x
    const dy = y - p.y
    z += p.h * Math.exp(-(dx * dx + dy * dy) / (2 * p.sigma * p.sigma))
  }
  return Math.min(z, 1.35)
}

function project(x, y, z, w, h) {
  const scale = Math.min(w * 0.44, h * 0.82)
  const cx = w * 0.5
  const cy = h * 0.6
  const nx = x - 0.5
  const ny = y - 0.5
  const sx = cx + (nx - ny) * scale * 0.92
  const sy = cy + (nx + ny) * scale * 0.46 - z * scale * 0.42
  return [sx, sy]
}

function heightColor(z, dark) {
  const t = Math.max(0, Math.min(1, z / 1.05))
  if (dark) {
    if (t < 0.45) {
      const k = t / 0.45
      return `rgb(${Math.round(18 + 20 * k)}, ${Math.round(30 + 62 * k)}, ${Math.round(62 + 125 * k)})`
    }
    const k = (t - 0.45) / 0.55
    return `rgb(${Math.round(38 + 185 * k)}, ${Math.round(92 + 100 * k)}, ${Math.round(187 - 80 * k)})`
  }
  if (t < 0.5) {
    const k = t / 0.5
    return `rgb(${Math.round(234 - 160 * k)}, ${Math.round(241 - 105 * k)}, ${Math.round(252 - 38 * k)})`
  }
  const k = (t - 0.5) / 0.5
  return `rgb(${Math.round(74 + 150 * k)}, ${Math.round(136 - 48 * k)}, ${Math.round(214 - 150 * k)})`
}

function stepSimulation(dt, peaks) {
  const eps = 0.012
  if (manualPeak) {
    manualPeak.h *= Math.pow(0.88, dt)
    if (manualPeak.h < 0.04) manualPeak = null
  }

  for (let i = 0; i < agents.length; i++) {
    const a = agents[i]
    const gx = (evalHeight(a.x + eps, a.y, peaks) - evalHeight(a.x - eps, a.y, peaks)) / (2 * eps)
    const gy = (evalHeight(a.x, a.y + eps, peaks) - evalHeight(a.x, a.y - eps, peaks)) / (2 * eps)

    // Assign nearest strongest attractor for visual swarm tinting
    let bestId = 0
    let bestPull = -1
    for (const p of peaks) {
      const d = Math.hypot(a.x - p.x, a.y - p.y) + 0.08
      const pull = p.h / d
      if (pull > bestPull) {
        bestPull = pull
        bestId = p.id
      }
    }
    a.cluster = bestId

    // Boids separation & alignment
    let sepX = 0
    let sepY = 0
    let aliX = 0
    let aliY = 0
    let near = 0
    for (let j = 0; j < agents.length; j++) {
      if (i === j) continue
      const b = agents[j]
      const dx = a.x - b.x
      const dy = a.y - b.y
      const d2 = dx * dx + dy * dy
      if (d2 > 0 && d2 < 0.0018) {
        const inv = 1 / Math.sqrt(d2)
        sepX += dx * inv * 0.00052
        sepY += dy * inv * 0.00052
      }
      if (d2 < 0.01) {
        aliX += b.vx
        aliY += b.vy
        near++
      }
    }
    if (near > 0) {
      aliX = (aliX / near - a.vx) * 0.055
      aliY = (aliY / near - a.vy) * 0.055
    }

    a.vx += gx * 0.003 * dt + sepX + aliX + (Math.random() - 0.5) * 0.001
    a.vy += gy * 0.003 * dt + sepY + aliY + (Math.random() - 0.5) * 0.001

    const speed = Math.hypot(a.vx, a.vy)
    const maxSpeed = 0.012
    if (speed > maxSpeed) {
      a.vx = (a.vx / speed) * maxSpeed
      a.vy = (a.vy / speed) * maxSpeed
    }
    a.vx *= 0.93
    a.vy *= 0.93

    a.x = Math.max(0.06, Math.min(0.94, a.x + a.vx * dt * 16))
    a.y = Math.max(0.06, Math.min(0.94, a.y + a.vy * dt * 16))
  }

  const activePeaks = peaks.filter((p) => p.h > 0.42).length
  if (manualPeak && manualPeak.h > 0.45) {
    phaseLabel.value = `New peak spawned (${activePeaks} active) — swarms re-aligning`
  } else if (activePeaks >= 2) {
    phaseLabel.value = `${activePeaks} active peaks — actors dividing into competing & parallel swarms`
  } else {
    phaseLabel.value = '1 dominant peak — dispersed actors uniting into one swarm'
  }
}

function drawFrame() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  if (!w || !h) return
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  const dark = isDark.value
  const peaks = getPeaks(simTime)

  const step = 1 / GRID
  ctx.lineWidth = 0.6
  ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(29, 99, 198, 0.2)'

  for (let iy = 0; iy < GRID; iy++) {
    for (let ix = 0; ix < GRID; ix++) {
      const x0 = ix * step
      const y0 = iy * step
      const x1 = x0 + step
      const y1 = y0 + step

      const z00 = evalHeight(x0, y0, peaks)
      const z10 = evalHeight(x1, y0, peaks)
      const z11 = evalHeight(x1, y1, peaks)
      const z01 = evalHeight(x0, y1, peaks)
      const avgZ = (z00 + z10 + z11 + z01) * 0.25

      const p00 = project(x0, y0, z00, w, h)
      const p10 = project(x1, y0, z10, w, h)
      const p11 = project(x1, y1, z11, w, h)
      const p01 = project(x0, y1, z01, w, h)

      ctx.beginPath()
      ctx.moveTo(p00[0], p00[1])
      ctx.lineTo(p10[0], p10[1])
      ctx.lineTo(p11[0], p11[1])
      ctx.lineTo(p01[0], p01[1])
      ctx.closePath()
      ctx.fillStyle = heightColor(avgZ, dark)
      ctx.fill()
      ctx.stroke()
    }
  }

  const palette = dark ? SWARM_COLORS_DARK : SWARM_COLORS_LIGHT
  for (const a of agents) {
    const z = evalHeight(a.x, a.y, peaks)
    const [sx, sy] = project(a.x, a.y, z + 0.035, w, h)
    ctx.beginPath()
    ctx.arc(sx, sy, 2.5, 0, Math.PI * 2)
    ctx.fillStyle = palette[a.cluster % palette.length]
    ctx.fill()
    ctx.lineWidth = 0.9
    ctx.strokeStyle = dark ? '#0f172a' : '#ffffff'
    ctx.stroke()
  }
}

function loop(ts) {
  if (!lastTs) lastTs = ts
  const dt = Math.min((ts - lastTs) / 1000, 0.05)
  lastTs = ts

  if (isPlaying.value) {
    simTime += dt
    stepSimulation(dt, getPeaks(simTime))
  }
  drawFrame()
  rafId = requestAnimationFrame(loop)
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
}

const modeValue = computed({
  get: () => (multiMode.value ? 'multi' : 'single'),
  set: (val) => {
    multiMode.value = val === 'multi'
  }
})

function handleCanvasClick(e) {
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  const cx = rect.width * 0.5
  const cy = rect.height * 0.6
  const scale = Math.min(rect.width * 0.44, rect.height * 0.82)
  const rx = (e.clientX - rect.left - cx) / (scale * 0.92)
  const ry = (e.clientY - rect.top - cy) / (scale * 0.46)
  const nx = 0.5 * (rx + ry) + 0.5
  const ny = 0.5 * (ry - rx) + 0.5
  manualPeak = {
    id: 3,
    x: Math.max(0.15, Math.min(0.85, nx)),
    y: Math.max(0.15, Math.min(0.85, ny)),
    h: 1.05,
    sigma: 0.14
  }
  if (!isPlaying.value) {
    isPlaying.value = true
  }
}

onMounted(() => {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    isPlaying.value = false
    simTime = 1.6
    stepSimulation(0.05, getPeaks(simTime))
    drawFrame()
  }
  rafId = requestAnimationFrame(loop)
  if (typeof ResizeObserver !== 'undefined' && canvasRef.value) {
    resizeObs = new ResizeObserver(() => drawFrame())
    resizeObs.observe(canvasRef.value)
  }
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  if (resizeObs) resizeObs.disconnect()
})
</script>

<template>
  <figure class="dynamic-landscape-card" aria-label="Interactive Dynamic Multi-Bump Problem-Attractor Landscape">
    <div class="dl-header">
      <div class="dl-title-wrap">
        <div class="dl-title">Dynamic Problem-Attractor Landscape</div>
        <div class="dl-status">{{ phaseLabel }}</div>
      </div>
    </div>

    <div class="dl-canvas-wrap">
      <canvas
        ref="canvasRef"
        class="dl-canvas"
        @click="handleCanvasClick"
        title="Click or tap anywhere on the landscape to spawn an extra problem peak"
      />
    </div>

    <div class="dl-toolbar">
      <button type="button" class="dl-btn" @click="togglePlay">
        {{ isPlaying ? 'Pause' : 'Play' }}
      </button>
      <div class="dl-select-wrap">
        <select v-model="modeValue" class="dl-select" aria-label="Landscape view" title="Choose simulation view">
          <option value="multi">Multiple Problems</option>
          <option value="single">Single Problem</option>
        </select>
        <svg class="dl-chevron" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path d="M2.5 4.25L6 7.75L9.5 4.25" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </div>

    <figcaption class="dl-caption">
      Multiple shifting problem peaks on a dynamic fitness landscape (<strong>Sewall Wright</strong>, 1932) moving living <strong>Boids Swarms</strong> (<strong>Craig Reynolds</strong>, 1987): as three or more bumps rise and dissolve across the terrain, actors continually <strong>divide into parallel swarms</strong> or <strong>unite around dominant attractors</strong>. <em>Click or tap anywhere on the terrain to spawn a fourth peak.</em>
    </figcaption>
  </figure>
</template>

<style scoped>
.dynamic-landscape-card {
  margin: 1.5rem 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}

.dl-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0.85rem 1.1rem 0.65rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.dl-title-wrap {
  min-width: 0;
}

.dl-title {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.3;
}

.dl-status {
  font-size: 0.78rem;
  color: var(--vp-c-brand-1);
  margin-top: 2px;
}

.dl-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0.6rem 1.1rem;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.dl-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.dl-btn,
.dl-select {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.2s, color 0.2s;
}

.dl-select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 28px;
}

.dl-chevron {
  position: absolute;
  right: 10px;
  pointer-events: none;
  color: var(--vp-c-text-2);
}

.dl-btn:hover,
.dl-select:hover,
.dl-select:focus-visible {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  outline: none;
}

.dl-canvas-wrap {
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 360px;
  background: var(--vp-c-bg);
  position: relative;
}

.dl-canvas {
  width: 100%;
  height: 100%;
  display: block;
  cursor: crosshair;
}

.dl-caption {
  padding: 0.75rem 1.1rem 0.9rem;
  font-size: 0.84rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  border-top: 1px solid var(--vp-c-divider);
}

@media (max-width: 599px) {
  .dl-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .dl-canvas-wrap {
    aspect-ratio: 4 / 3;
    max-height: 290px;
  }
}
</style>
