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
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'loose',
      theme: isDark.value ? 'dark' : 'default',
      flowchart: { htmlLabels: true, curve: 'basis' }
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
  margin: 1.5rem 0;
  padding: 1rem;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  overflow-x: auto;
  display: flex;
  justify-content: center;
}

.mermaid-svg {
  max-width: 100%;
}

.mermaid-svg :deep(svg) {
  max-width: 100%;
  height: auto;
}

.mermaid-fallback {
  margin: 0;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}
</style>
