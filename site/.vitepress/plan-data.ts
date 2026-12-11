// 中心站「项目规划」页的仓规划目录数据源。
// 卡片只从这份数据渲染，正文里不再手写链接列表，新增一个仓只要在这里补一条。
// slug 对应 document/plans/<slug>.md，构建期由 plan-checks.ts 核对，漏一条就报错。
// 一句话定位和标签的写法：定位讲这个仓第二年做什么，标签给读者一个能不能上手的判断。

export interface PlanEntry {
  /** document/plans 下的文件名，不带 .md */
  slug: string
  /** 卡片标题，一般就是仓库名 */
  title: string
  /** 一句话定位 */
  summary: string
  /** 一到三个标签，写读者关心的条件，不写组织架构 */
  tags: string[]
  /** 卡片底部小字，放原来夹在列表里的补充说明 */
  note?: string
}

export interface PlanSection {
  id: string
  title: string
  description: string
  plans: PlanEntry[]
}

/** 本站自己的规划，不塞进仓库网格，单独一条横栏 */
export const hostPlan: PlanEntry = {
  slug: 'central-station',
  title: '中心站建设规划',
  summary: '学习路线、跨仓交接、阶段进度和发布入口都在这里维护。',
  tags: ['本站', '长期建设'],
  note: '年度建设事项暂不细排，页内是长期方向。',
}

export const planSections: PlanSection[] = [
  {
    id: 'lang-tools',
    title: '语言与工具基础',
    description: '语言主课和工具链实训，读者没有开发板也能开始。',
    plans: [
      {
        slug: 'embedbox',
        title: 'EmbedBox',
        summary: '工具实训课，围绕一个小程序学构建、运行、调试和交叉编译。',
        tags: ['工具', '无板可做'],
      },
      {
        slug: 'c-journey',
        title: 'C-Journey',
        summary: 'C 语言主课，面向第一次学编程的大学生，从搭环境讲到写库。',
        tags: ['入门', '无板可做'],
      },
      {
        slug: 'tutorial-awesome-modern-cpp',
        title: 'Tutorial_AwesomeModernCPP',
        summary: '十卷现代 C++ 教程，从 C 基础讲到软件工程和领域实践。',
        tags: ['C++', '已交付'],
      },
      {
        slug: 'tutorial-awesome-qt',
        title: 'Tutorial_AwesomeQt',
        summary: 'Qt 6 中文教程，新版合并入门和进阶，源码分析可独立选读。',
        tags: ['Qt', '教程'],
        note: '第二年从一个可复做的 Qt Widgets 桌面项目出发，让读者做出能从源码构建运行的 GUI 程序。嵌入式 Qt 等 lightroot 的 Linux QEMU 镜像。',
      },
      {
        slug: 'aex',
        title: 'aex',
        summary: 'AELS 的 C++ 视频站和共享基础库分发入口。',
        tags: ['视频', '基础库'],
        note: '已并入 CFDesktop 的旧同名基础库由 CFDesktop 维护。',
      },
    ],
  },
  {
    id: 'systems',
    title: '系统与内核基础',
    description: '操作系统、RTOS 和硬件知识，在电脑上就能开始学。',
    plans: [
      {
        slug: 'penguin-lab',
        title: 'PenguinLab',
        summary: '以 Linux 为主的操作系统学习与研究仓，研究按问题展开。',
        tags: ['操作系统', '研究'],
      },
      {
        slug: 'rtoshub',
        title: 'RTOSHub',
        summary: '实时操作系统教程，在电脑上学任务、队列、同步和调度。',
        tags: ['RTOS', '无板可做'],
      },
      {
        slug: 'zeros',
        title: 'ZerOS',
        summary: 'C++23 写的裸机实时内核，可用来研究任务切换和中断唤醒。',
        tags: ['RTOS', '内核'],
      },
      {
        slug: 'cinux-book',
        title: 'Cinux-Book',
        summary: '把 Cinux 的已发布能力整理成能跟做的中文教程。',
        tags: ['教程', '跟版重放'],
      },
      {
        slug: 'tutorial-awesome-hardware',
        title: 'Tutorial_AwesomeHardware',
        summary: '硬件学习笔记，第二年增加在电脑上读原理图和数据手册的练习。',
        tags: ['硬件', '无板可做'],
      },
    ],
  },
  {
    id: 'forges',
    title: '平台工坊',
    description: '按手头的板子选入口，从点亮一直走到跑起自己构建的系统。',
    plans: [
      {
        slug: 'st-forge',
        title: 'ST-Forge',
        summary: '单片机实践主课，在 Blue Pill 上用 C 学 Cortex-M3 和外设控制。',
        tags: ['MCU', '需开发板'],
      },
      {
        slug: 'devtree-journey',
        title: 'devtree-journey',
        summary: '设备树实训，改硬件描述、核对实际加载的树，另练自己写解析工具。',
        tags: ['Linux', '设备树'],
      },
      {
        slug: 'imx-forge',
        title: 'imx-forge',
        summary: 'i.MX6ULL 入门主线，从 U-Boot 走到内核、rootfs、驱动和用户态应用。',
        tags: ['Linux', '需开发板'],
      },
      {
        slug: 'rk-forge',
        title: 'rk-forge',
        summary: 'Rockchip 教学与工程仓，按手头的 RK3506B、RK3568 或 RK3588 选路。',
        tags: ['Linux', '按板分流'],
      },
    ],
  },
  {
    id: 'products',
    title: '系统与产品',
    description: '持续演进的操作系统、工具集和桌面，稳定能力交给教学重放。',
    plans: [
      {
        slug: 'cinux',
        title: 'Cinux',
        summary: 'x86_64 内核、用户态、文件系统和 GUI，年底走联合验收。',
        tags: ['产品', '年底联合验收'],
      },
      {
        slug: 'cfbox',
        title: 'CFBox',
        summary: 'C++23 写的 Unix 命令行工具集，一个可执行文件提供一组命令。',
        tags: ['产品', 'Cinux 用户态'],
      },
      {
        slug: 'cfdesktop',
        title: 'CFDesktop',
        summary: '基于 Qt 6 的嵌入式桌面框架，另维护一组可独立运行的小应用。',
        tags: ['产品', '板端可选'],
      },
      {
        slug: 'vesper',
        title: 'vesper',
        summary: '以用户态程序运行的桌面，参考 Windows 和 macOS 的操作习惯。',
        tags: ['产品', '桌面'],
      },
    ],
  },
  {
    id: 'research',
    title: '专题研究',
    description: '围绕具体问题积累笔记，每个专题都能自己跑实验核对。',
    plans: [
      {
        slug: 'cpp-research',
        title: 'C++ 专题研究',
        summary: '配置文件格式与内存管理两组专题，每次围绕一个问题补笔记。',
        tags: ['专题', 'C++'],
        note: '由 Tutorial_cpp_SimpleIniParser 和 anatomy_memory 两仓共用。',
      },
      {
        slug: 'eai',
        title: 'eai',
        summary: '上位机与嵌入式 AI 专题，从可读的 C++ 推理示例讲到板端部署。',
        tags: ['专题', '无板可做'],
      },
    ],
  },
  {
    id: 'infra',
    title: '工具与基建',
    description: '支撑构建、模拟和引导的设施，不自动成为学习者的下一站。',
    plans: [
      {
        slug: 'bootflint',
        title: 'bootflint',
        summary: '自研引导程序，从复位后的第一段代码写到装载系统与应用。',
        tags: ['引导', '三端验收'],
      },
      {
        slug: 'lightroot',
        title: 'lightroot',
        summary: '嵌入式根文件系统构建器，管包、依赖、工具链和镜像布局。',
        tags: ['构建', 'rootfs'],
        note: '除镜像交付外，更新 README 的状态说明和过时的厂商源码引用。',
      },
      {
        slug: 'micro-forge',
        title: 'micro-forge',
        summary: 'C++23 写的 STM32F103 模拟器，不买开发板也能跑真固件。',
        tags: ['验证', '无板可做'],
      },
    ],
  },
]

/** 卡片上的全部规划页，构建期核对用 */
export const allPlanEntries: PlanEntry[] = [
  hostPlan,
  ...planSections.flatMap((section) => section.plans),
]
