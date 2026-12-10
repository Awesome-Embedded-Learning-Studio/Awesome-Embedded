---
title: 学习关系
---

# AELS 学习关系

按你想做的事选入口：学语言，从工具或 C、现代 C++ 主课进入。想做单片机、嵌入式 Linux 或自研系统，可以直接找对应路线，遇到没学过的知识再回来补。没有开发板也能开始，各路线会写明电脑和模拟器能验证到哪里。

维护者的交付目标与验收安排见 [AELS 第二年年度规划](/plans/#aels-第二年年度规划)。你可以直接跟做已发布的实验，不用等其他路线做完。

```mermaid
flowchart TB
    accTitle: AELS 学习关系图
    accDescr: 图中列出工具、语言、系统与平台实践的常见衔接。读者可以按能力和目标直接进入想学的路线。
    START["开发工具<br/>EmbedBox"] --> C["C 语言主课<br/>C-Journey"]
    START --> CPP["现代 C++ 主课<br/>Tutorial_AwesomeModernCPP"]
    C -. 想学现代 C++ .-> CPP
    C --> |多文件构建与链接| MCU["MCU 实践<br/>ST-Forge"]
    CPP -. F103 应用对照 .-> MCU
    CPP --> ENG["工程实践<br/>aex 与独立项目"]
    CPP -. 按需选读 .-> EAI["AI 专题<br/>eai"]
    CPP --> BOOK["自研操作系统教程<br/>Cinux-Book"]
    BOOK -. 对照主仓源码 .-> CINUX["Cinux"]
    MCU -. 想自己写实时内核 .-> ZEROS["ZerOS 连载"]
    MCU -. 想自己写引导程序 .-> BOOT["bootflint"]
    SYS["系统基本功<br/>PenguinLab / RTOSHub / 硬件知识"] -. 按需深化 .-> MCU
    SYS -. 按需深化 .-> ELINUX["嵌入式 Linux 实践<br/>imx-forge / rk-forge"]
    ENG -. 工程方法 .-> MCU
    ENG -. 工程方法 .-> ELINUX

    SIM["micro-forge<br/>验证设施"] -. 提供验证 .-> MCU
    BM["buildmeter<br/>构建基建"] -. 被实际消费 .-> ELINUX
```

图在窄屏可以左右滑动，点右下角的按钮放大。

这张图只画稳定的学习关系，不承诺每个仓库的未来终点，也不把产品和基建伪装成课程阶段。

## 怎样理解图中的关系

| 关系 | 含义 | 示例 |
|---|---|---|
| 建议继续 | 常见的学习顺序，读者可以按需跳过 | EmbedBox 之后继续学习 C-Journey 或 ModernCPP |
| 按需深化 | 可以提前学习，也可以在实践中遇到问题再回来补 | 用 PenguinLab 理解 Linux 内核机制 |
| 工程桥梁 | 把语言知识带入需求、设计、测试、版本和下游消费 | aex 与 SimpleIniParser |
| 提供验证 | 支撑课程或产品验证，本身不是固定下一课 | micro-forge 支撑部分 STM32 固件实验 |
| 被实际消费 | 通过固定依赖或交付契约进入真实工程 | imx/rk 使用 buildmeter |
| 稳定重放 | 产品继续前进，教学仓库选择稳定能力讲解 | Cinux-Book 重放 Cinux 稳定能力 |

## 四个学习区域

### [工具、语言与工程基础](/roadmap/01-fundamentals/)

EmbedBox 教常用工具。C-Journey 和 ModernCPP 分别是 C 与现代 C++ 的主课，读者可以在课程里边学语言边跑示例，遇到工具问题再回来查 EmbedBox。想继续练工程交付，可以选对应的工程项目。

### [MCU 实践](/roadmap/02-mcu/)

当前以 ST-Forge 为建设主线。读者可以按需查 [RTOSHub](/projects/rtoshub) 的实时操作系统教程，或从 AwesomeHardware 补硬件知识。RTOSHub 的新版计划分别重写 FreeRTOS 和 RT-Thread 两条课程，都不作为进入 ST-Forge 的前提。micro-forge 为受支持的实验提供模拟验证。

通用 C 驱动计划从 BareMetal-Drivers 并入 ST-Forge，C++ 串口 shell 则从 bareline 并入 libestdx。想研究实时内核的实现，可以独立选读 [ZerOS](/projects/zeros)。

### [嵌入式 Linux 实践](/roadmap/03-linux/)

imx-forge 和 rk-forge 是并列入口，读者按手头的平台选。imx-forge 带读者走完 i.MX6ULL 上的 Linux 工程，rk-forge 在仓内教 Rockchip 的共同基础，再按板实践。PenguinLab、devtree-journey、CFBox、buildmeter 和 lightroot 按需提供专题、工程项目或构建工具。

### [Cinux：产品与教学重放](/roadmap/04-specialty/)

想自己写操作系统，可以从 Cinux-Book 进入，在 QEMU 里按固定版本跟做，或读 Cinux 主仓看仍在探索的设计。没有开发板也能学习，MCU 和嵌入式 Linux 实验都可以按需选做。

## 并行专题：[AI 推理选读](/roadmap/04-specialty/#ai-推理选读)

想学 AI 推理，可以从普通电脑上的 C++ 示例入手，之后再按手头设备选择嵌入式部署练习。

## 共同验证底线

```text
人审知识陈述
    → 示例能够编译
    → 正反行为测试
    → Host / 模拟器 / QEMU 运行
    → 真板或真实产品完成工程交接
```

并非每个仓库都必须同时具备全部层次。中心站会说明当前证据停在哪里：Host 和模拟器可以证明功能语义与确定性行为，但不能替代实时性、电气、功耗、射频和真板时序。

## 版本怎样协作

AELS 不要求所有仓库共享同一个组织版本。发生教学或工程交接时，由提供方给出一个推荐 Tag 或 SHA，并随能力切片说明前置知识、文件映射、构建测试命令、预期结果、已知限制和迁移方式。尚未形成稳定切片的仓库继续标记为建设中，不用虚构版本成熟度。
