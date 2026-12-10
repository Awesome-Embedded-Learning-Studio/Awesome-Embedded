export type ProjectLane = 'learning' | 'product' | 'infrastructure'

export type ProjectStage = 'building' | 'verifiable' | 'delivered' | 'maintained'

export type LearningGroup =
  | 'tools-language'
  | 'cpp-engineering'
  | 'systems-fundamentals'
  | 'mcu-practice'
  | 'linux-practice'
  | 'gui-topics'

export type ProductGroup = 'os-product' | 'components' | 'cf-desktop'

export type InfrastructureGroup = 'verification' | 'build-toolchain'

export type ProjectGroup<L extends ProjectLane = ProjectLane> = L extends 'learning'
  ? LearningGroup
  : L extends 'product'
    ? ProductGroup
    : InfrastructureGroup

export interface AelsProject<L extends ProjectLane = ProjectLane> {
  name: string
  slug: string
  repo: string
  lane: L
  group: ProjectGroup<L>
  kind: string
  domains: string[]
  stage: ProjectStage
  position: string
  description: string
  evidence: string
  relations: string[]
  /** 本仓 TODO 页在仓库里的路径，不填默认根目录 TODO.md。各仓的文档目录不统一，所以按仓配 */
  todo?: string
}

export interface LaneGroup<L extends ProjectLane = ProjectLane> {
  id: ProjectGroup<L>
  title: string
  description?: string
}

const github = (name: string) => `https://github.com/Awesome-Embedded-Learning-Studio/${name}`

export const laneLabels: Record<ProjectLane, { title: string; description: string }> = {
  learning: {
    title: '教学线',
    description: '围绕学习深度组织的教程、平台工坊和工程实践。仓库之间允许交叉，并不构成统一的强制前置链。',
  },
  product: {
    title: '产品线',
    description: '持续演进的真实产品与公共组件。教学线只在稳定版本上解释和重放能力，不复制整座产品仓库。',
  },
  infrastructure: {
    title: '基建与验证',
    description: '为课程、构建和真实交付提供验证能力；它们支撑学习路线，但不自动成为学习者的下一站。',
  },
}

export const laneGroups: { [L in ProjectLane]: LaneGroup<L>[] } = {
  learning: [
    {
      id: 'tools-language',
      title: '工具与语言基础',
      description: '终端工具链与 C / Modern C++ 语言承重墙，为一切实践准备基础能力。',
    },
    {
      id: 'cpp-engineering',
      title: 'C++ 工程实践',
      description: '从语言能力走进真实工程交付：规格、测试、安装、版本与下游消费。',
    },
    {
      id: 'systems-fundamentals',
      title: '系统与硬件基础',
      description: '内核、RTOS、硬件与 OS 教学重放等通用系统知识，按需穿插学习。',
    },
    {
      id: 'mcu-practice',
      title: 'MCU 实践',
      description: '从 STM32 裸机寄存器到 FreeRTOS 综合工程的 MCU 建设主线。',
    },
    {
      id: 'linux-practice',
      title: '嵌入式 Linux 实践',
      description: '打通 U-Boot、内核、设备树、rootfs 与板端调试的平台工坊与高阶工程。',
    },
    {
      id: 'gui-topics',
      title: 'GUI 与专题',
      description: 'Qt 技术教程与独立工程专题，与产品组件形成工程交接关系。',
    },
  ],
  product: [
    {
      id: 'os-product',
      title: '系统产品',
      description: '持续演进的前沿操作系统产品，稳定能力交给教学重放。',
    },
    {
      id: 'components',
      title: '组件与库',
      description: '被真实产品消费的公共基础库与 Qt 组件。',
    },
    {
      id: 'cf-desktop',
      title: 'CF 桌面生态',
      description: 'CFDesktop 桌面产品及其应用集与资源供应链。',
    },
  ],
  infrastructure: [
    {
      id: 'verification',
      title: '验证设施',
      description: '为课程和固件提供确定性模拟、故障观察与 CI 验证入口。',
    },
    {
      id: 'build-toolchain',
      title: '构建与工具链',
      description: '服务真实构建链的构建观测、构建系统与交叉工具链实验。',
    },
  ],
}

export const projects: AelsProject[] = [
  {
    name: 'EmbedBox',
    slug: 'embedbox',
    repo: github('EmbedBox'),
    lane: 'learning',
    group: 'tools-language',
    kind: '入门教程',
    domains: ['工具', '嵌入式'],
    stage: 'verifiable',
    position: 'AELS 的工具实训课，给学习者练习开发调试环境，也供各仓读者查工具问题。',
    description: '用同一个小程序练习本地构建和调试，再交叉编译，在 QEMU 里观察串口输出。',
    evidence: '公开主线已有贯穿实验，持续集成配置了 Ubuntu 上的命令核对和实验重跑。',
    relations: ['能编译运行小程序后可接 C-Journey 或 Tutorial_AwesomeModernCPP', '无板实验接 ST-Forge，按 imx-forge 的环境要求选学 Linux 工具'],
  },
  {
    name: 'C-Journey',
    slug: 'c-journey',
    repo: github('C-Journey'),
    lane: 'learning',
    group: 'tools-language',
    kind: '语言教程',
    domains: ['C', '编程入门'],
    stage: 'building',
    position: 'AELS 的 C 语言主课，主要面向第一次学习编程的大学生。',
    description: '新版从运行第一个程序讲到交付一个可测试、可复用的小型通用 C 库。',
    evidence: '新版分支已有八个单元和配套示例，结课样例已完成构建和测试验证。新版尚未合入主线。',
    relations: ['遇到工具问题可查 EmbedBox', '想继续学单片机可接 ST-Forge，想学现代 C++ 可接 Tutorial_AwesomeModernCPP'],
  },
  {
    name: 'Tutorial_AwesomeModernCPP',
    slug: 'tutorial-awesome-modern-cpp',
    repo: github('Tutorial_AwesomeModernCPP'),
    lane: 'learning',
    group: 'tools-language',
    kind: '语言教程',
    domains: ['C++', '工程方法'],
    stage: 'delivered',
    position: '系统学习现代 C++，并把语言能力带入系统软件、MCU、Linux 和产品工程。',
    description: 'C++ 语言承重墙，侧重语言深度、工程方法与领域实践。',
    evidence: '课程主体、可编译示例、CI 和版本发布已经形成。',
    relations: ['为 C++ 工程实践和产品组件提供语言基础', '与 EmbedBox 的工具内容按学习目的继续深化'],
  },
  {
    name: 'aex',
    slug: 'aex',
    repo: github('aex'),
    lane: 'learning',
    group: 'cpp-engineering',
    kind: '工程方法 Hub',
    domains: ['C++', '工程交付', '基础库'],
    stage: 'building',
    position: '《现代 C++ 工程实践》的配套仓：把库本身做成可以接入的产品，工程做法通过视频与文档讲出来。',
    description: '原 engineering_cpp 改名而来；C++ 基础库与工程实践教学合在一个仓里，边做边讲。',
    evidence: 'CMake INTERFACE 库已有构建、测试与文档目录；视频系列连载中。',
    relations: ['通过 submodule 挂 SimpleIniParser 与 anatomy_memory 两个 spoke', '被 QuarkWidgets 等产品组件消费'],
  },
  {
    name: 'Tutorial_cpp_SimpleIniParser',
    slug: 'tutorial-cpp-simple-ini-parser',
    repo: github('Tutorial_cpp_SimpleIniParser'),
    lane: 'learning',
    group: 'cpp-engineering',
    kind: '工程实践',
    domains: ['C++', '库设计'],
    stage: 'building',
    position: '用一个边界明确的小型库完整经历规格、错误模型、测试、安装、版本和下游消费。',
    description: '演示“小工程怎样做对”，不追求成为功能最强的 INI 库。',
    evidence: '已有课程与代码基础；新的工程闭环正在小步重构。',
    relations: ['由 aex 组织', '计划交付库、ini-check 工具与真实消费者'],
  },

  {
    name: 'anatomy_memory',
    slug: 'anatomy-memory',
    repo: github('anatomy_memory'),
    lane: 'learning',
    group: 'cpp-engineering',
    kind: '高阶工程实验',
    domains: ['C++', '内存管理'],
    stage: 'building',
    position: '先证明内存池正确，再严谨讨论性能、缓存和 benchmark。',
    description: '以所有权、不变量、对齐、并发检查和测量方法为核心的高阶工程实验。',
    evidence: '已有实现和测试；完整 sanitizer、CI 与严格基准仍需补齐。',
    relations: ['由 aex 组织', '不预设“必然比 malloc 快”的结论'],
  },
  {
    name: 'PenguinLab',
    slug: 'penguin-lab',
    repo: github('PenguinLab'),
    lane: 'learning',
    group: 'systems-fundamentals',
    kind: '操作系统研究',
    domains: ['Linux', '操作系统'],
    stage: 'building',
    position: '以 Linux 为例学操作系统基础，再按问题选读研究专题。',
    description: '研究内核机制、驱动与 Linux 上游进展，也关注 Windows 等系统的历史和机制。',
    evidence: '已有实验环境教程、内核与驱动材料和 QEMU 示例记录，基础路线和首批专题待整理。',
    relations: ['可独立学习，也可为 imx-forge 和 rk-forge 的内核与驱动问题提供参照', '为 Cinux 提供操作系统设计对照'],
  },
  {
    name: 'Tutorial_FreeRTOS',
    slug: 'tutorial-freertos',
    repo: github('Tutorial_FreeRTOS'),
    lane: 'learning',
    group: 'systems-fundamentals',
    kind: '系统教程',
    domains: ['RTOS', 'C'],
    stage: 'building',
    position: '在 Host 上学习任务、队列、同步等 RTOS 语义，再到具体 MCU 处理平台差异。',
    description: '通用 RTOS 知识补充，不把主机模拟结论冒充真板时序结论。',
    evidence: '已有 Host 可运行示例；代码级 CI 验证仍需加强。',
    relations: ['为 ST-Forge 的 FreeRTOS 内容提供概念补充', 'Host 模拟不替代真板验收'],
  },

  {
    name: 'Tutorial_AwesomeHardware',
    slug: 'tutorial-awesome-hardware',
    repo: github('Tutorial_AwesomeHardware'),
    lane: 'learning',
    group: 'systems-fundamentals',
    kind: '硬件教程',
    domains: ['硬件', '板级调试'],
    stage: 'building',
    position: '在真实板级问题出现时补充电源、电路、器件、接口和读手册能力。',
    description: '嵌入式硬件知识补充；现有内容以电源电子为主，MCU 硬件部分仍在生长。',
    evidence: '电源与功率变换内容已经形成；MCU 方向目前只建立了初步入口。',
    relations: ['可伴随 ST-Forge 和 Linux 开发板实践按需学习'],
  },
  {
    name: 'ST-Forge',
    slug: 'st-forge',
    repo: github('ST-Forge'),
    todo: 'documentations/todo/README.md',
    lane: 'learning',
    group: 'mcu-practice',
    kind: 'MCU 工坊',
    domains: ['STM32', '裸机'],
    stage: 'building',
    position: '具备基本工具能力和足够的 C 语言能力后，进入 STM32F1 的启动、寄存器、外设和调试实践。',
    description: '当前 MCU 教学建设主线；围绕课程、代码、模拟和真板逐步建立验证闭环。',
    evidence: '课程设计已经形成，仓库实现仍处早期建设阶段。',
    relations: ['micro-forge 提供部分确定性模拟能力', 'Tutorial_FreeRTOS 提供概念补充', '后续接收 BareMetal-Drivers 的通用 C 驱动', '不预设统一结课产品'],
  },
  {
    name: 'BareMetal-Drivers',
    slug: 'baremetal-drivers',
    repo: github('BareMetal-Drivers'),
    lane: 'learning',
    group: 'mcu-practice',
    kind: '代码资产',
    domains: ['MCU', '驱动'],
    stage: 'building',
    position: '通用裸机 C 驱动与器件资产，后续并入 ST-Forge。',
    description: '通用驱动与平台适配分开，迁移验收后再退役独立仓。',
    evidence: '已有 STM32 与 OLED/I2C 等代码；新仓验证尚未完成。',
    relations: ['ST-Forge 负责接收和首轮板级验证'],
  },
  {
    name: 'bareline',
    slug: 'bareline',
    repo: github('bareline'),
    lane: 'learning',
    group: 'mcu-practice',
    kind: '工程桥梁',
    domains: ['C++', 'MCU'],
    stage: 'verifiable',
    position: '面向资源受限设备的现代 C++ 串口 shell。',
    description: '计划把 shell、测试和示例并入 libestdx，验证后再退役独立仓。',
    evidence: '具备 Host 测试、交叉构建与 STM32F103 真板示例。',
    relations: ['后续由 libestdx 承接，不是 ST-Forge C 主课的前置'],
  },
  {
    name: 'imx-forge',
    slug: 'imx-forge',
    repo: github('imx-forge'),
    lane: 'learning',
    group: 'linux-practice',
    kind: 'Linux 平台工坊',
    domains: ['i.MX6ULL', 'Embedded Linux'],
    stage: 'delivered',
    position: '在 i.MX6ULL 上从试跑 Linux 和认识 U-Boot 开始，再学内核、根文件系统、驱动和用户态应用。',
    description: '嵌入式 Linux 入门主线和工程工坊。把能单独跟做的板级项目装进可复建的系统镜像。',
    evidence: '已有版本发布、可复现构建和真板验证记录。',
    relations: ['与 rk-forge 是并列的嵌入式 Linux 入口', '固定版本消费 buildmeter', '为 CFBox 提供开发板验收环境'],
  },
  {
    name: 'rk-forge',
    slug: 'rk-forge',
    repo: github('rk-forge'),
    lane: 'learning',
    group: 'linux-practice',
    kind: 'Linux 平台工坊',
    domains: ['Rockchip', 'Embedded Linux'],
    stage: 'building',
    position: '在本仓完成共同入门，再按手头的 RK3506B、RK3568 或 RK3588 选一条路线。',
    description: 'Rockchip 教学和工程仓：工业 Linux、Linux 驱动与 Android 应用、端侧 AI 与媒体按板分工。',
    evidence: '各板已分别记录部分启动或外设验证，Android 应用的部署镜像仍待确认。',
    relations: ['与 imx-forge 并列，仓内教共同基础', '固定版本消费 buildmeter'],
  },
  {
    name: 'CFBox',
    slug: 'cfbox',
    repo: github('CFBox'),
    lane: 'learning',
    group: 'linux-practice',
    kind: '高阶工程',
    domains: ['C++', 'Linux userspace'],
    stage: 'verifiable',
    position: '作为 Linux userspace 高阶工程，研究 POSIX 行为、差分测试、rootfs、PID 1 与板端交付。',
    description: '真实 C++23 系统软件项目，不逐个把大量 applet 重新讲成知识文章。',
    evidence: '具有系统测试，并已在 i.MX6ULL 上作为 PID 1 运行。',
    relations: ['通过 imx-forge 完成板端验证', '可作为 Linux userspace 工程交接案例'],
  },
  {
    name: 'Tutorial_AwesomeQt',
    slug: 'tutorial-awesome-qt',
    repo: github('Tutorial_AwesomeQt'),
    lane: 'learning',
    group: 'gui-topics',
    kind: '技术教程',
    domains: ['Qt', 'GUI'],
    stage: 'building',
    position: '系统学习 Qt 6；稳定能力可由产品组件提供真实消费和升级案例。',
    description: 'Qt 学习仓库，不把整个 CF 产品线复制为教程。',
    evidence: '已有大规模教程内容；需要继续加强精细化与工程验证。',
    relations: ['可选取 QuarkWidgets 或 CF 产品中的稳定组件做工程交接'],
  },
  {
    name: 'Cinux',
    slug: 'cinux',
    repo: github('Cinux'),
    lane: 'product',
    group: 'os-product',
    kind: '前沿系统产品',
    domains: ['OS', 'C++'],
    stage: 'verifiable',
    position: '持续探索 x86_64 内核、用户态、文件系统和 GUI，并把稳定能力交给教学重放。',
    description: '现代 C++ 操作系统实验产品；基础组件和 GUI 代码统一收拢在本仓库维护。',
    evidence: '已有 Host/QEMU 测试、版本发布与可运行系统能力。',
    relations: ['稳定能力由 Cinux-Book 负责教学重放'],
  },
  {
    name: 'Cinux-Book',
    slug: 'cinux-book',
    repo: github('Cinux-Book'),
    lane: 'learning',
    group: 'systems-fundamentals',
    kind: '系统教程',
    domains: ['OS', 'C++'],
    stage: 'verifiable',
    position: '按稳定切片重放 Cinux 的操作系统能力，保证课程连续和实验可复现。',
    description: 'Cinux 的教学入口，不追逐产品仓库中的每个前沿变更。',
    evidence: '已有分阶段教程和可构建、可运行的实验路径。',
    relations: ['消费 Cinux 的稳定版本或 SHA'],
  },
  {
    name: 'QuarkWidgets',
    slug: 'quark-widgets',
    repo: github('QuarkWidgets'),
    lane: 'product',
    group: 'components',
    kind: '产品组件',
    domains: ['Qt', 'GUI'],
    stage: 'building',
    position: '维护可被桌面产品和工具复用的 Qt 组件。',
    description: '真实 Qt 组件库，不强行改造成百科式教程仓。',
    evidence: '已有组件、测试与真实消费者；依赖交接仍需继续收敛。',
    relations: ['构筑在 aex 之上', '被 CFDesktop 等产品消费'],
  },
  {
    name: 'CFDesktop',
    slug: 'cfdesktop',
    repo: github('CFDesktop'),
    lane: 'product',
    group: 'cf-desktop',
    kind: '桌面产品',
    domains: ['Qt', 'Embedded Linux'],
    stage: 'building',
    position: '持续建设嵌入式桌面产品，并通过 Linux 平台完成部署和真板验收。',
    description: '产品线主体；不为教学重新复制一座 CF 教程大仓。',
    evidence: '桌面框架与主机侧能力持续建设，嵌入式交付链仍需闭环。',
    relations: ['消费 QuarkWidgets 与 aex', '原 CFDeskit 应用集与 CF-Gallery 壁纸包已并进本仓', '由 imx/rk 提供部署环境'],
  },
  {
    name: 'micro-forge',
    slug: 'micro-forge',
    repo: github('micro-forge'),
    lane: 'infrastructure',
    group: 'verification',
    kind: '验证设施',
    domains: ['STM32', '模拟器'],
    stage: 'verifiable',
    position: '为受支持的 STM32F103 固件提供确定性模拟、故障观察和 CI 入口。',
    description: 'Cortex-M3 全系统模拟器；既可作为高级工程研究，也主要承担 MCU 验证职责。',
    evidence: '具备自动测试、CI、端到端回归，并能运行受支持的真实 HAL 固件。',
    relations: ['为 ST-Forge 的部分实验提供验证', '模拟结果不替代电气、功耗和真板时序'],
  },
  {
    name: 'buildmeter',
    slug: 'buildmeter',
    repo: github('buildmeter'),
    lane: 'infrastructure',
    group: 'build-toolchain',
    kind: '构建基建',
    domains: ['Build', 'Observability'],
    stage: 'verifiable',
    position: '为长时间 GNU make 工程提供流式解析、阶段、进度和 ETA。',
    description: '纯粹的 AELS 基建线，不作为嵌入式 Linux 学习步骤。',
    evidence: '已被 imx-forge 和 rk-forge 以固定版本消费。',
    relations: ['服务 imx-forge 与 rk-forge 的真实构建链'],
  },
  {
    name: 'lightroot',
    slug: 'lightroot',
    repo: github('lightroot'),
    lane: 'infrastructure',
    group: 'build-toolchain',
    kind: '构建系统实验',
    domains: ['Rootfs', 'Build'],
    stage: 'building',
    position: '实验 typed IR、依赖解析、lockfile、执行器与最小 rootfs。',
    description: '当前只按构建系统实验定位，不宣称替代 Buildroot。',
    evidence: '已有 i.MX 配置和镜像方向，执行与 rootfs 闭环仍未完整。',
    relations: ['需要在 QEMU 或真实平台完成最小 rootfs 闭环后再扩大定位'],
  },
  {
    name: 'qt-compile-pipeline',
    slug: 'qt-compile-pipeline',
    repo: github('qt-compile-pipeline'),
    lane: 'infrastructure',
    group: 'build-toolchain',
    kind: '交叉构建实验',
    domains: ['Qt', 'Toolchain'],
    stage: 'building',
    position: '解释并实现 host Qt、target Qt、sysroot、toolchain 与 SDK bundle 的真实交付。',
    description: '不继续扩张成万能一键脚本；是否独立保留取决于真实产品交付链。',
    evidence: '已有 Qt ARM 交叉构建脚本，尚未与 CFDesktop/BSP 建立完整固定版本交接。',
    relations: ['需要进入 CFDesktop 与 Linux BSP 的真实交付链'],
  },
  {
    name: 'ZerOS',
    slug: 'zeros',
    repo: github('ZerOS'),
    lane: 'learning',
    group: 'systems-fundamentals',
    kind: '教学专题',
    domains: ['RTOS', 'MCU', '现代 C++'],
    stage: 'building',
    position: '用 C++23 从零写一个裸机 RTOS，在 Cortex-M3 上理解实时系统机制。',
    description: '玩具级但约束严格：无堆、无 RTTI、无异常、无 C ABI，一套内核在桌面单测、Renode 与 QEMU 仿真以及真板环境运行。',
    evidence: 'MIT 许可，README 标明 Cortex-M3 与 freestanding 约束（2026-10-23 读取仓库首页）。',
    relations: ['README 自述与 Tutorial_AwesomeModernCPP 建立联动', '承接 Tutorial_FreeRTOS 概念通识之后的 RTOS 实战'],
  },
  {
    name: 'libestdx',
    slug: 'libestdx',
    repo: github('libestdx'),
    lane: 'learning',
    group: 'mcu-practice',
    kind: '嵌入式组件库',
    domains: ['MCU', '现代 C++', '驱动'],
    stage: 'building',
    position: '提供 C++23 器件组件，当前以 STM32F103C8T6 为主要验证平台。',
    description: '和 ModernCPP 的 F103 教程联动，后续承接 bareline 的串口 shell、测试和示例。',
    evidence: '已有 F103 器件与 UART 示例、Renode 验证入口。',
    relations: ['Tutorial_AwesomeModernCPP 的联动仓库', '供 ST-Forge 读者按需选读，不是 C 主课前置'],
  },
  {
    name: 'devtree-journey',
    slug: 'devtree-journey',
    repo: github('devtree-journey'),
    lane: 'learning',
    group: 'linux-practice',
    kind: '专题实验',
    domains: ['设备树', 'Linux', 'U-Boot'],
    stage: 'building',
    position: '面向 Linux 与 U-Boot 学习和验证设备树，也练习自己编写设备树工具。',
    description: '无板练习从编译产物查到 Linux 使用的树。edtc 的长期目标是替换 dtc。',
    evidence: '已有十四组实验和 QEMU 运行时设备树记录，edtc 还在起步。',
    relations: ['为 imx-forge 和 rk-forge 提供设备树排查参照', '与 bootflint 分别讲设备树及引导交接'],
  },
]

// fail loud：数据不一致时在 import 即刻暴露（dev / build / 侧边栏生成都会经过这里）
{
  const groupIds: Record<ProjectLane, Set<string>> = {
    learning: new Set(laneGroups.learning.map((group) => group.id)),
    product: new Set(laneGroups.product.map((group) => group.id)),
    infrastructure: new Set(laneGroups.infrastructure.map((group) => group.id)),
  }
  const seenSlugs = new Set<string>()
  for (const project of projects) {
    if (!groupIds[project.lane].has(project.group)) {
      throw new Error(`project-data: 项目 ${project.name} 的 group "${project.group}" 不属于 lane "${project.lane}"`)
    }
    if (project.todo && /^\//.test(project.todo)) {
      throw new Error(`project-data: 项目 ${project.name} 的 todo 要写仓库内的相对路径，不以 / 开头`)
    }
    if (seenSlugs.has(project.slug)) {
      throw new Error(`project-data: slug "${project.slug}" 重复（${project.name}）`)
    }
    seenSlugs.add(project.slug)
  }
}

export const DEFAULT_TODO_PATH = 'TODO.md'
const projectBySlug = new Map(projects.map((project) => [project.slug, project]))
/** 某座仓的 TODO 页在 GitHub 上的地址，总站「路线与进行中」的细节链接从这里来 */
export function projectTodoUrl(slug: string | undefined): string | undefined {
  if (!slug) return undefined
  const project = projectBySlug.get(slug)
  if (!project) return undefined
  return `${project.repo}/blob/HEAD/${project.todo || DEFAULT_TODO_PATH}`
}

export const publicProjectNames = projects.map((project) => project.name)
export const projectSlugs = projects.map((project) => project.slug)
