<template>
  <div class="mermaid-diagram" ref="container">
    <div v-if="svg" class="mermaid-svg" v-html="svg" />
    <pre v-else class="mermaid-fallback"><code>{{ decodedCode }}</code></pre>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useData } from 'vitepress'

const props = defineProps({
  code: {
    type: String,
    required: true
  }
})

const { isDark } = useData()
const svg = ref('')
const decodedCode = computed(() => {
  try {
    return decodeURIComponent(props.code)
  } catch {
    return props.code
  }
})

async function renderDiagram() {
  if (typeof window === 'undefined') return
  try {
    const mermaidModule = await import('mermaid')
    const mermaid = mermaidModule.default || mermaidModule
    const dark = isDark.value
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'loose',
      theme: 'base',
      themeVariables: dark
        ? {
            background: 'transparent',
            primaryColor: '#1b2430',
            primaryTextColor: '#e2e8f0',
            primaryBorderColor: '#647eff',
            lineColor: '#64748b',
            secondaryColor: '#1e293b',
            tertiaryColor: '#0f172a',
            edgeLabelBackground: '#161b22',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontSize: '14px'
          }
        : {
            background: 'transparent',
            primaryColor: '#ffffff',
            primaryTextColor: '#1e293b',
            primaryBorderColor: '#3451b2',
            lineColor: '#64748b',
            secondaryColor: '#f8fafc',
            tertiaryColor: '#f1f5f9',
            edgeLabelBackground: '#f8fafc',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontSize: '14px'
          },
      flowchart: {
        htmlLabels: true,
        curve: 'basis',
        padding: 16,
        nodeSpacing: 32,
        rankSpacing: 44,
        wrappingWidth: 280
      }
    })
    const id = `mermaid-${Math.random().toString(36).slice(2, 10)}`
    const { svg: rendered } = await mermaid.render(id, decodedCode.value)
    svg.value = rendered
  } catch (err) {
    console.error('[MermaidDiagram] render error:', err)
  }
}

onMounted(() => {
  renderDiagram()
})

watch(isDark, () => {
  renderDiagram()
})
</script>

<style scoped>
.mermaid-diagram {
  margin: 1.75rem 0;
  padding: 1.5rem 1.25rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  overflow-x: auto;
  display: flex;
  justify-content: center;
}

.mermaid-svg {
  width: 100%;
  display: flex;
  justify-content: center;
}

.mermaid-svg :deep(svg) {
  max-width: 100%;
  height: auto;
}

.mermaid-svg :deep(.node rect),
.mermaid-svg :deep(.node polygon) {
  rx: 8px;
  ry: 8px;
  stroke-width: 1.5px;
}

/* Prevent VitePress .vp-doc p (margin: 16px 0; line-height: 28px) from clipping Mermaid labels */
.mermaid-svg :deep(p),
.mermaid-svg :deep(.nodeLabel),
.mermaid-svg :deep(.edgeLabel) {
  margin: 0 !important;
  padding: 0 !important;
  line-height: 1.35 !important;
  font-size: 13.5px !important;
}

.mermaid-fallback {
  margin: 0;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}
</style>
