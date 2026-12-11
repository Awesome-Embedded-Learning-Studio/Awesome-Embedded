// 「项目规划」页数据源的构建期核对，fail loud：import 即校验，dev 与 build 都会经过。
// 本文件只在 config（Node 环境）里运行，不会被引进浏览器包。
// 核对的理由：规划页的卡片从 plan-data 渲染，正文不再手写链接。数据与文档目录一旦不同步，
// 页面上就会出现点不开的卡片，或者写了却没入口的规划页，所以这里直接让构建停。
import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { allPlanEntries, planSections } from './plan-data'

const PLANS_DIR = resolve(process.cwd(), 'document/plans')
// 不是仓规划页，不进卡片：目录页自己，以及其他仓库的定位与交接
const NOT_A_PLAN = new Set(['index', 'repository-roles'])

{
  if (!existsSync(PLANS_DIR)) {
    throw new Error(`plan-data: 找不到 ${PLANS_DIR}，构建要在仓库根目录跑`)
  }

  const files = new Set(
    readdirSync(PLANS_DIR)
      .filter((name) => name.endsWith('.md'))
      .map((name) => name.slice(0, -3))
      .filter((slug) => !NOT_A_PLAN.has(slug)),
  )

  const seen = new Set<string>()
  for (const entry of allPlanEntries) {
    if (seen.has(entry.slug)) {
      throw new Error(`plan-data: slug "${entry.slug}" 重复`)
    }
    seen.add(entry.slug)

    if (!files.has(entry.slug)) {
      throw new Error(
        `plan-data: "${entry.slug}" 在 document/plans/ 下没有对应的 md 文件，卡片会点不开`,
      )
    }
    if (!entry.title.trim() || !entry.summary.trim()) {
      throw new Error(`plan-data: "${entry.slug}" 缺 title 或 summary，两样都要写`)
    }
    if (entry.tags.length === 0) {
      throw new Error(`plan-data: "${entry.slug}" 没有标签，读者没法判断能不能上手`)
    }
  }

  for (const slug of files) {
    if (!seen.has(slug)) {
      throw new Error(
        `document/plans/${slug}.md 还没有进规划页：在 plan-data.ts 里补一条，或把这个文件归到别的分区`,
      )
    }
  }

  for (const section of planSections) {
    if (section.plans.length === 0) {
      throw new Error(`plan-data: 分区 "${section.id}" 下没有规划，空分区别留着`)
    }
    if (!section.title.trim() || !section.description.trim()) {
      throw new Error(`plan-data: 分区 "${section.id}" 缺标题或说明`)
    }
  }
}
