<script setup lang="ts">
import { computed, defineComponent, h, onMounted, ref, watch, type PropType } from 'vue'
import { withBase } from 'vitepress'
import { todoItems, trackLabels, phaseOrder, phaseLabels } from '../../todo-data'
import type { TodoItem, TodoPhase } from '../../todo-data'
import { projectTodoUrl } from '../../project-data'

const done = computed(() =>
  todoItems.filter((item) => item.status === 'done').sort((a, b) => b.month.localeCompare(a.month)).slice(0, 10),
)
const active = computed(() => todoItems.filter((item) => item.status === 'active'))
const queued = computed(() => todoItems.filter((item) => item.status === 'queued'))
// 排队中按路线总图的阶段分组，组内保持数据文件的书写顺序
const queuedByPhase = computed(() =>
  phaseOrder
    .map((phase) => ({
      phase,
      label: phaseLabels[phase].title,
      items: todoItems.filter((item) => item.status === 'queued' && item.phase === phase),
    }))
    .filter((group) => group.items.length > 0),
)
const counts = computed(() => {
  const byTrack = new Map<string, number>()
  for (const item of todoItems) byTrack.set(item.track, (byTrack.get(item.track) || 0) + 1)
  return [...byTrack.entries()].map(([track, n]) => `${trackLabels[track as TodoItem['track']].title} ${n}`).join(' · ')
})

function href(item: TodoItem): string {
  if (item.projectSlug) return withBase(`/projects/${item.projectSlug}`)
  return withBase(item.detail || '/')
}
// 细节链接：条目手写的优先，否则按仓在 project-data 里配的 todo 路径拼
function detailUrl(item: TodoItem): string {
  return item.detail || projectTodoUrl(item.projectSlug) || '/'
}

function detailLabel(item: TodoItem): string {
  const url = detailUrl(item)
  if (/\/blob\/HEAD\//.test(url)) return '去仓库看 TODO'
  if (/^https?:\/\//.test(url)) return '去仓库看细节'
  if (/^\/plans\//.test(url)) return '去规划页看细节'
  return '看细节'
}

// 三栏用 Tab 切换，当前栏写进 URL 的 hash（#active / #queued / #done），周报可以直接指到某一栏
type TabKey = 'active' | 'queued' | 'done'
const tabs: { key: TabKey; title: string }[] = [
  { key: 'active', title: '进行中' },
  { key: 'queued', title: '排队中' },
  { key: 'done', title: '最近完成' },
]
function tabCount(key: TabKey): number {
  return key === 'active' ? active.value.length : key === 'queued' ? queued.value.length : done.value.length
}
function tabFromHash(): TabKey {
  const hit = tabs.find((t) => t.key === window.location.hash.slice(1))
  return hit ? hit.key : 'active'
}
const current = ref<TabKey>('active')
onMounted(() => {
  current.value = tabFromHash()
  window.addEventListener('hashchange', () => {
    current.value = tabFromHash()
  })
})
function select(key: TabKey) {
  current.value = key
  history.replaceState(null, '', `#${key}`)
}

// 卡片正文：终点、现在的位置各一行，右下角挂细节链接。scoped 样式对子组件不生效，
// 所以样式用类名前缀 card- 并写在本文件的 style 里用 :deep 选中
const CardRows = defineComponent({
  props: { item: { type: Object as PropType<TodoItem>, required: true } },
  setup(props) {
    return () =>
      h('div', { class: 'card-rows' }, [
        h('dl', { class: 'card-row' }, [h('dt', '终点'), h('dd', props.item.goal)]),
        h('dl', { class: 'card-row' }, [h('dt', '现在'), h('dd', props.item.now)]),
        h('a', { class: 'card-detail', href: withBase(detailUrl(props.item)) }, `${detailLabel(props.item)} →`),
      ])
  },
})
</script>
<template>
  <div class="todo-board">
    <p class="todo-counts">{{ counts }}（只登记已拍板的方向，任务级与未拍板不公开）</p>

    <div class="todo-tabs" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="todo-tab"
        :class="{ active: current === tab.key }"
        role="tab"
        :aria-selected="current === tab.key"
        @click="select(tab.key)"
      >
        {{ tab.title }}
        <span class="todo-count" :class="{ active: current === tab.key }">{{ tabCount(tab.key) }}</span>
      </button>
    </div>

    <div v-show="current === 'active'" role="tabpanel">
      <ul v-if="active.length" class="todo-cards">
        <li v-for="item in active" :key="item.id" class="todo-card">
          <div class="todo-card-head">
            <span class="todo-track">{{ trackLabels[item.track].title }}</span>
            <a v-if="href(item)" class="todo-title" :href="href(item)">{{ item.title }}</a>
            <span v-else class="todo-title">{{ item.title }}</span>
          </div>
          <CardRows :item="item" />
        </li>
      </ul>
      <p v-else class="todo-empty">现在没有进行中的方向。</p>
    </div>

    <div v-show="current === 'queued'" role="tabpanel">
      <section v-for="group in queuedByPhase" :key="group.phase" class="todo-phase">
        <h3 class="todo-phase-head">
          <span>{{ group.label }}</span>
          <span class="todo-count">{{ group.items.length }}</span>
        </h3>
        <ul class="todo-cards">
          <li v-for="item in group.items" :key="item.id" class="todo-card">
            <div class="todo-card-head">
              <span class="todo-track">{{ trackLabels[item.track].title }}</span>
              <a v-if="href(item)" class="todo-title" :href="href(item)">{{ item.title }}</a>
              <span v-else class="todo-title">{{ item.title }}</span>
            </div>
            <CardRows :item="item" />
          </li>
        </ul>
      </section>
    </div>

    <div v-show="current === 'done'" role="tabpanel">
      <ul class="todo-list">
        <li v-for="item in done" :key="item.id">
          <span class="todo-month">{{ item.month }}</span>
          <span class="todo-track">{{ trackLabels[item.track].title }}</span>
          <a v-if="href(item)" :href="href(item)">{{ item.title }}</a>
          <span v-else>{{ item.title }}</span>
          <span class="todo-desc"> —— {{ item.goal }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.todo-tabs {
  display: flex;
  gap: 0.4em;
  margin: 0 0 1em;
  padding-bottom: 1px;
  border-bottom: 1px solid var(--vp-c-divider-1);
}
.todo-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  margin-bottom: -1px;
  padding: 0.45em 0.9em;
  border: none;
  border-bottom: 2px solid transparent;
  background: none;
  color: var(--vp-c-text-2);
  font-size: 0.95em;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;
}
.todo-tab:hover {
  color: var(--vp-c-text-1);
}
.todo-tab.active {
  color: var(--vp-c-brand-1);
  border-bottom-color: var(--vp-c-brand-1);
}
.todo-tab.active .todo-count {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.todo-empty {
  margin: 1em 0;
  color: var(--vp-c-text-3);
  font-size: 0.92em;
}
.todo-counts {
  margin: 0 0 0.8em;
  font-size: 0.85em;
  opacity: 0.7;
}
.todo-count {
  display: inline-block;
  min-width: 1.6em;
  padding: 0 0.5em;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 0.7em;
  font-weight: 500;
  line-height: 1.7;
  text-align: center;
  vertical-align: middle;
}
.todo-month {
  display: inline-block;
  margin-right: 0.5em;
  font-size: 0.85em;
  opacity: 0.75;
}
.todo-track {
  display: inline-block;
  padding: 0 0.6em;
  border: 1px solid var(--vp-c-divider-1);
  border-radius: 999px;
  color: var(--vp-c-text-2);
  font-size: 0.72em;
  line-height: 1.7;
  white-space: nowrap;
}
.todo-desc {
  opacity: 0.85;
}

.todo-cards {
  margin: 0;
  padding: 0;
  list-style: none;
}
.todo-phase {
  margin-top: 0.8em;
}
.todo-phase-head {
  display: flex;
  align-items: center;
  gap: 0.5em;
  margin: 0 0 0.8em;
  padding-bottom: 0.4em;
  border-bottom: 1px solid var(--vp-c-divider-1);
  font-size: 1em;
}
.todo-phase-head .todo-count {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.todo-card {
  position: relative;
  margin-bottom: 0.8em;
  padding: 0.9em 1.1em 0.8em;
  border: 1px solid var(--vp-c-divider-1);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  transition: border-color 0.25s;
}
.todo-card:hover {
  border-color: var(--vp-c-brand-1);
}
.todo-card-head {
  display: flex;
  align-items: center;
  gap: 0.6em;
  flex-wrap: wrap;
  margin-bottom: 0.5em;
  font-weight: 600;
}
.todo-title {
  color: var(--vp-c-text-1);
  text-decoration: none;
  font-size: 1.02em;
}
a.todo-title:hover {
  color: var(--vp-c-brand-1);
}

:deep(.card-rows) {
  margin: 0;
  font-size: 0.92em;
  line-height: 1.7;
}
:deep(.card-row) {
  display: grid;
  grid-template-columns: 2.6em 1fr;
  gap: 0 0.6em;
  margin: 0.15em 0;
}
:deep(.card-row dt) {
  color: var(--vp-c-text-3);
  font-size: 0.8em;
  line-height: 2.1;
  text-align: right;
}
:deep(.card-row dd) {
  margin: 0;
  color: var(--vp-c-text-2);
}
:deep(.card-row dd strong) {
  color: var(--vp-c-text-1);
  font-weight: 500;
}
:deep(.card-detail) {
  display: block;
  margin-top: 0.4em;
  color: var(--vp-c-brand-1);
  font-size: 0.8em;
  text-align: right;
  text-decoration: none;
}
:deep(.card-detail:hover) {
  text-decoration: underline;
}
</style>
