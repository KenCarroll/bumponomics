<template>
  <div class="pop-container">
    <div class="pop-header">
      <span class="pop-badge">Qualification Standard</span>
      <p class="pop-lead">Proof-of-Problem requires empirical evidence across three diagnostic filters:</p>
    </div>

    <div class="pop-grid">
      <!-- Card 1: Disadvantage -->
      <div class="pop-card disadvantage-card">
        <div class="card-header">
          <div class="card-icon-wrap disadvantage-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
              <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
              <path d="M7 21h10"></path>
              <path d="M12 3v18"></path>
              <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"></path>
            </svg>
          </div>
          <span class="card-num">01</span>
        </div>
        <h3 class="card-title">Disadvantage</h3>
        <p class="card-desc">Does it inflict a measurable operational, financial, or strategic handicap relative to systemic peers?</p>
      </div>

      <!-- Card 2: Dysfunction -->
      <div class="pop-card dysfunction-card">
        <div class="card-header">
          <div class="card-icon-wrap dysfunction-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
          </div>
          <span class="card-num">02</span>
        </div>
        <h3 class="card-title">Dysfunction</h3>
        <p class="card-desc">Is a critical tool, workflow, communication channel, or biological process stalling, leaking energy, or breaking down?</p>
      </div>

      <!-- Card 3: Demise -->
      <div class="pop-card demise-card">
        <div class="card-header">
          <div class="card-icon-wrap demise-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <span class="card-num">03</span>
        </div>
        <h3 class="card-title">Demise</h3>
        <p class="card-desc">Does it present an existential threat to the survival, vitality, or carrying capacity of the participant or its host environment?</p>
      </div>
    </div>

    <div class="pop-footer">
      <span class="pop-rule-tag">The Zero-Noise Rule</span>
      <p class="pop-footer-text">If an issue exhibits <strong>zero Disadvantage, zero Dysfunction, and zero Demise</strong>, it is cosmetic preference or friction noise—not a problem worth allocating capital, attention, or swarms to solve.</p>
    </div>
  </div>
</template>

<style scoped>
.pop-container {
  margin: 2.25rem 0;
  padding: 1.5rem 1.25rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
  box-sizing: border-box;
}

.pop-header {
  margin-bottom: 1.25rem;
}

.pop-badge {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 3px 10px;
  border-radius: 9999px;
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
  margin-bottom: 0.5rem;
}

.pop-lead {
  font-size: 1.12rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin: 0 !important;
}

.pop-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
  box-sizing: border-box;
}

@media (max-width: 768px) {
  .pop-grid {
    grid-template-columns: 1fr;
    gap: 0.85rem;
  }
}

.pop-card {
  position: relative;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1.15rem 1rem;
  display: flex;
  flex-direction: column;
  min-width: 0;
  box-sizing: border-box;
  height: 100%;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.pop-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px -4px rgba(0, 0, 0, 0.08);
}

.disadvantage-card:hover {
  border-color: #3b82f6;
}
.dysfunction-card:hover {
  border-color: #f59e0b;
}
.demise-card:hover {
  border-color: #ef4444;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.card-icon-wrap {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.disadvantage-icon {
  background: rgba(59, 130, 246, 0.12);
  color: #3b82f6;
}

.dysfunction-icon {
  background: rgba(245, 158, 11, 0.12);
  color: #f59e0b;
}

.demise-icon {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
}

.card-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin: 0 0 0.45rem 0 !important;
  border: none !important;
  padding: 0 !important;
  line-height: 1.25;
}

.card-num {
  font-size: 0.72rem;
  font-weight: 700;
  font-family: var(--vp-font-family-mono, monospace);
  color: var(--vp-c-text-3);
  background: var(--vp-c-bg-mute);
  padding: 2px 7px;
  border-radius: 6px;
  flex-shrink: 0;
}

.card-desc {
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  margin: 0 !important;
}

.pop-footer {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px dashed var(--vp-c-divider);
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

@media (max-width: 640px) {
  .pop-footer {
    flex-direction: column;
    gap: 0.35rem;
  }
}

.pop-rule-tag {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--vp-c-bg-mute);
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.pop-footer-text {
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  margin: 0 !important;
}
</style>
