<script setup lang="ts">
import { withBase } from 'vitepress'
import { hostPlan, planSections } from '../../plan-data'

const href = (slug: string) => withBase(`/plans/${slug}`)
</script>

<template>
  <a class="plan-host" :href="href(hostPlan.slug)">
    <span class="plan-host-label">本站</span>
    <span class="plan-host-title">{{ hostPlan.title }}</span>
    <span class="plan-host-summary">{{ hostPlan.summary }}</span>
    <span class="plan-host-arrow" aria-hidden="true">→</span>
  </a>

  <section v-for="section in planSections" :key="section.id" class="plan-section">
    <h3 :id="section.id" class="plan-section-title">
      {{ section.title }}
      <span class="plan-section-count">{{ section.plans.length }}</span>
    </h3>
    <p class="plan-section-desc">{{ section.description }}</p>

    <div class="plan-grid">
      <a v-for="plan in section.plans" :key="plan.slug" class="plan-card" :href="href(plan.slug)">
        <span class="plan-name">{{ plan.title }}</span>
        <span class="plan-summary">{{ plan.summary }}</span>
        <span v-if="plan.note" class="plan-note">{{ plan.note }}</span>
        <span class="plan-tags">
          <span v-for="tag in plan.tags" :key="tag" class="plan-tag">{{ tag }}</span>
        </span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.plan-host {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 1.5rem 0 0;
  padding: 12px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--aels-radius-md);
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-decoration: none !important;
  transition: border-color var(--aels-dur) var(--aels-ease);
}

.plan-host:hover {
  border-color: var(--vp-c-brand-1);
}

.plan-host-label {
  font-size: 11px;
  line-height: 18px;
  padding: 0 6px;
  border-radius: var(--aels-radius-xs);
  color: var(--vp-c-brand-2);
  background: color-mix(in srgb, var(--vp-c-brand-1) 10%, transparent);
}

.plan-host-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.plan-host-summary {
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.plan-host-arrow {
  margin-left: auto;
  font-size: 13px;
  color: var(--vp-c-text-3);
}

.plan-section {
  margin-top: 2.5rem;
}

.plan-section-title {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 0 0 4px;
  padding: 0;
  border: none;
  font-size: 17px;
  letter-spacing: 0.02em;
}

.plan-section-count {
  font-size: 12px;
  font-weight: 400;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.plan-section-desc {
  max-width: 760px;
  margin: 0 0 1rem;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}

.plan-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 14px;
  align-items: stretch;
}

.plan-card {
  display: flex;
  flex-direction: column;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--aels-radius-md);
  background: var(--vp-c-bg);
  color: inherit;
  text-decoration: none !important;
  transition:
    border-color var(--aels-dur) var(--aels-ease),
    box-shadow var(--aels-dur) var(--aels-ease);
}

.plan-card:hover {
  border-color: var(--vp-c-brand-1);
}

.dark .plan-card {
  background: var(--vp-c-bg-elv);
  border-color: var(--vp-c-border);
}

.plan-name {
  font-family: var(--aels-font-mono);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--vp-c-text-1);
  transition: color var(--aels-dur) var(--aels-ease);
  overflow-wrap: anywhere;
}

.plan-card:hover .plan-name {
  color: var(--vp-c-brand-1);
}

.plan-summary {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.plan-note {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px dashed var(--vp-c-divider);
  font-size: 12px;
  line-height: 1.6;
  color: var(--vp-c-text-3);
}

.plan-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  padding-top: 12px;
}

.plan-tag {
  font-size: 11px;
  line-height: 20px;
  padding: 0 7px;
  border-radius: var(--aels-radius-xs);
  color: var(--vp-c-text-2);
  background: var(--vp-c-default-soft);
  white-space: nowrap;
}

@media (max-width: 639px) {
  .plan-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .plan-card {
    padding: 16px;
  }

  /* 窄屏换行后箭头会单独掉到下一行，收掉 */
  .plan-host-arrow {
    display: none;
  }
}
</style>
