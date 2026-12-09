// 中心站「路线与进行中」的公开数据源（单一真相源）。
// 只登记已拍板的方向级事项，每条写三样：终点、现在的位置、去哪里看细节。
// 单一仓库的任务级细节留在各仓自己的 TODO 里，本文件不收，格式说明见
// document/todo/index.md。各仓条目的「终点」和《第二年各仓定位》的「第二年年底」
// 抄同一份，改一处要同步另一处。
// 维护约定：只手写，不从 orgorg 自动导出（导出默认拒绝）。日期粒度到月，
// 不对外承诺任何节奏。状态：queued 已拍板未领取 / active 进行中（封顶 4 条，
// 对齐总规划的并行容量）/ done 已完成。
export type TodoStatus = 'queued' | 'active' | 'done'
export type TodoTrack = 'central' | 'learning' | 'product' | 'infra'
/** 路线总图的四个阶段。hub 是中心站自己的事，ongoing 是不归任何阶段的常年维护 */
export type TodoPhase = 'hub' | 1 | 2 | 3 | 4 | 'ongoing'

export interface TodoItem {
  id: string
  /** 短名，列表里当标题 */
  title: string
  track: TodoTrack
  status: TodoStatus
  phase: TodoPhase
  /** 终点：这件事做到什么算完，一句 */
  goal: string
  /** 现在的位置：当前到哪一步，句尾带查证的月份 */
  now: string
  /** 去哪里看细节。填了 projectSlug 的条目可以不填，按 project-data 里该仓的 todo 路径自动拼 */
  detail?: string
  /** 引用项目目录里的仓库时填 slug，构建期与 project-data 核对 */
  projectSlug?: string
  /** 月份（YYYY-MM）：登记、完成与最近变动共用这一种粒度 */
  month: string
}

export const trackLabels: Record<TodoTrack, { title: string }> = {
  central: { title: '中心站' },
  learning: { title: '教学线' },
  product: { title: '产品线' },
  infra: { title: '基建' },
}

export const phaseOrder: TodoPhase[] = ['hub', 1, 2, 3, 4, 'ongoing']

export const phaseLabels: Record<TodoPhase, { title: string }> = {
  hub: { title: '中心站' },
  1: { title: '阶段一 · 公共基础与实践入口' },
  2: { title: '阶段二 · 单片机线成型' },
  3: { title: '阶段三 · 嵌入式 Linux 工程与自研系统' },
  4: { title: '阶段四 · 交给读者' },
  ongoing: { title: '常年维护' },
}

export const todoItems: TodoItem[] = [
  {
    id: 'blog-launch',
    title: '博客与周报机制上线',
    track: 'central',
    status: 'done',
    phase: 'hub',
    goal: '文章区带上日期、标签、自动列表与 RSS，周报收拢为博客的固定形式。',
    now: '已完成（2026-10）',
    detail: '/blog/',
    month: '2026-10',
  },
  {
    id: 'cfg-param',
    title: '站点配置参数化',
    track: 'central',
    status: 'done',
    phase: 'hub',
    goal: 'base 路径与线上域名不再写死，本地可换环境构建预览，非法配置构建即报错。',
    now: '已完成（2026-10）',
    detail: 'https://github.com/Awesome-Embedded-Learning-Studio/Awesome-Embedded',
    month: '2026-10',
  },
  {
    id: 'new-repos',
    title: '新仓上架',
    track: 'central',
    status: 'done',
    phase: 'hub',
    goal: 'ZerOS、libestdx、devtree-journey 进入项目目录与学习地图。',
    now: '已完成（2026-10）',
    detail: '/projects/',
    month: '2026-10',
  },
  {
    id: 'narrative-align',
    title: '学习地图口径对齐',
    track: 'central',
    status: 'done',
    phase: 'hub',
    goal: '学习地图的 GUI 叙事对齐新口径，清掉站内旧足迹。',
    now: '已完成（2026-10）',
    detail: '/roadmap/',
    month: '2026-10',
  },
  {
    id: 'bilingual-og',
    title: '双语骨架与全站 OG 标签',
    track: 'central',
    status: 'done',
    phase: 'hub',
    goal: '中英双语结构与每页的分享预览标签落成，英文内容等中文稳定后翻译。',
    now: '已完成（2026-08）',
    detail: '/en/',
    month: '2026-08',
  },
  {
    id: 'frontend-restyle',
    title: '中心站前端改版',
    track: 'central',
    status: 'done',
    phase: 'hub',
    goal: '阅读尺度、找路与组件语言的系统性改版，正文提到 16px，学习入口提前，窄屏换文字版学习树。',
    now: '已完成（2026-10）',
    detail: '/',
    month: '2026-10',
  },
  {
    id: 'weekly-return',
    title: '周报复刊',
    track: 'central',
    status: 'active',
    phase: 'hub',
    goal: '周报以博客文章的形式持续出刊。',
    now: '2026-10 复刊，持续出刊中',
    detail: '/blog/',
    month: '2026-10',
  },
  {
    id: 'en-translate',
    title: '英文站翻译',
    track: 'central',
    status: 'queued',
    phase: 'hub',
    goal: '中文内容稳定后按同样结构整体翻译。',
    now: '英文站维持骨架，等中文稳定（2026-10）',
    detail: '/en/',
    month: '2026-10',
  },
  {
    id: 'modern-cpp-second-year',
    title: 'TAMCPP 第二年课程建设',
    track: 'learning',
    status: 'queued',
    phase: 'ongoing',
    projectSlug: 'tutorial-awesome-modern-cpp',
    goal: '到 2027 年 12 月 8 日，TAMCPP 的核心教程在普通 Markdown 和网站上都能顺畅阅读。读者从卷一出发，能按目标选路，做完一个可验证的现代 C++ 项目，并按发布版本找到对应教程和代码。',
    now: '年度定位与验收目标已定，仓内执行计划尚未编写（2026-12）',
    detail: '/plans/tutorial-awesome-modern-cpp',
    month: '2026-12',
  },
  {
    id: 'c-journey-second-year',
    title: 'C-Journey 新版入门课程',
    track: 'learning',
    status: 'queued',
    phase: 'ongoing',
    projectSlug: 'c-journey',
    goal: '到 2027 年 12 月 8 日，C-Journey 的新版入门主线正式发布。第一次学编程的读者能在普通电脑上从搭环境开始，沿课程独立做完并交付一个小型通用 C 库。另一个人拿到代码和说明，能编译它、跑它的测试，再从自己的程序里调用它。读者能按发布版本找到同一版教程和示例。',
    now: '年度目标已定，新版分支已有主线正文和可运行的结课样例，尚未合入主线（2026-12）',
    detail: '/plans/c-journey',
    month: '2026-12',
  },
  {
    id: 'embedbox-second-year',
    title: 'EmbedBox 开发工具实训',
    track: 'learning',
    status: 'queued',
    phase: 'ongoing',
    projectSlug: 'embedbox',
    goal: '到 2027 年 12 月 8 日，读者能在普通电脑上搭建并使用适合自己的开发调试环境，独立构建、运行和调试一个小程序。继续走嵌入式工具路线的读者，能为 ARM 生成程序，并在不买开发板的情况下，用 QEMU 跑出预期的串口输出。',
    now: '年度目标已定，公开主线已有无板实验和 Ubuntu 自动重跑配置，仓内执行计划另写（2026-12）',
    detail: '/plans/embedbox',
    month: '2026-12',
  },
  {
    id: 'st-forge-revive',
    title: 'ST-Forge 正文成型',
    track: 'learning',
    status: 'queued',
    phase: 2,
    projectSlug: 'st-forge',
    goal: 'P0 到 P3 的正文写完，每个实验标明验证到了哪一层，点灯模板和正文归位。',
    now: '点灯模板和正文归位中，仓库实现仍在早期建设阶段（2026-12）',
    month: '2026-12',
  },
  {
    id: 'bootflint-tier1',
    title: 'bootflint 第一档',
    track: 'learning',
    status: 'queued',
    phase: 2,
    goal: '第一档走通：从 QEMU 的 mps2-an385 测试床走到 Blue Pill 开发板，跑通含镜像校验的串口更新。',
    now: '只证明了 QEMU 上的 Cortex-M3 入口，教程第一章成文（2026-12）',
    detail: 'https://github.com/Awesome-Embedded-Learning-Studio/bootflint',
    month: '2026-12',
  },
  {
    id: 'embedded-linux-project',
    title: '嵌入式 Linux 项目实践',
    track: 'learning',
    status: 'queued',
    phase: 3,
    projectSlug: 'imx-forge',
    goal: '到 2027 年 12 月 8 日，imx-forge 交付一套可从源码复建的 i.MX6ULL 嵌入式 Linux 系统和一组可独立跟做、也能装入同一份镜像的工程项目。读者能按同版教程构建并启动系统，选一个项目完成改动，重建镜像并复验。教程分别写明 i.MX6ULL 开发板和 QEMU 各自验证了什么，并附可复做的步骤和运行记录。',
    now: '年度定位和验收已定。QEMU 已验证到登录提示符，首发项目和仓内执行计划另定（2026-12）',
    detail: '/plans/imx-forge',
    month: '2026-12',
  },
  {
    id: 'cinux-to-board',
    title: 'Cinux 到板',
    track: 'product',
    status: 'queued',
    phase: 3,
    projectSlug: 'cinux',
    goal: 'ARMv7 端口从 QEMU 走到 i.MX6ULL 开发板，进到 shell 并运行一个自己写的用户程序，串口日志存档。',
    now: 'ARMv7 端口在 QEMU 里运行，还没上板（2026-11）',
    month: '2026-11',
  },
  {
    id: 'penguinlab-research',
    title: 'PenguinLab 研究板块',
    track: 'learning',
    status: 'queued',
    phase: 'ongoing',
    projectSlug: 'penguin-lab',
    goal: '先修正 README 和进度索引的数字，再完成第一个研究单元。',
    now: '已从铺教程转向研究，第一个研究单元还没选定（2026-12）',
    detail: 'https://github.com/Awesome-Embedded-Learning-Studio/PenguinLab',
    month: '2026-12',
  },
  {
    id: 'lightroot-qemu',
    title: '无板可复现镜像',
    track: 'infra',
    status: 'queued',
    phase: 'ongoing',
    projectSlug: 'lightroot',
    goal: 'lightroot 产出 QEMU 能跑的镜像样例，没板子的读者也能做实验。',
    now: '已有 i.MX 配置和镜像方向，执行与 rootfs 闭环还没完整（2026-12）',
    detail: 'https://github.com/Awesome-Embedded-Learning-Studio/lightroot',
    month: '2026-12',
  },
  {
    id: 'ai-on-device',
    title: '设备端 AI 首个应用',
    track: 'learning',
    status: 'queued',
    phase: 'ongoing',
    projectSlug: 'rk-forge',
    goal: '在 RK3588 或 STM32 上跑通第一个真正跑在设备上的 AI 应用。',
    now: '三板定位已经形成，RK3588 的 NPU 章还没有开发板基线（2026-12）',
    detail: '/plans/rk-forge/',
    month: '2026-12',
  },
  {
    id: 'joint-release',
    title: '联合发行',
    track: 'infra',
    status: 'queued',
    phase: 'ongoing',
    goal: '一条命令克隆全部相关仓库，本地门户串起全部文档站，三道门槛后推进。',
    now: '排队中，未开工（2026-10）',
    detail: '/plans/central-station/',
    month: '2026-10',
  },
]
