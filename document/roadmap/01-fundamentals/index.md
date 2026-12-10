---
title: "工具、语言与工程基础"
---

# 工具、语言与工程基础

我们把工具一件件配到能用，接着围绕语言看它背后的机制，最后把语言知识送进一个能测试、安装、发布、交给下游消费的工程。

## EmbedBox：练开发工具，遇到问题回来查

[EmbedBox](/projects/embedbox) 用同一个小程序带你练习终端、构建和调试。Windows 上可以用 WSL2，Linux 上可以直接用本机环境。想接着练嵌入式工具，再用交叉编译器生成 ARM 程序，在 QEMU 模拟器里看它的串口输出。[EmbedBox 规划](/plans/embedbox)列了各段的验收和后续去向。

如果你已经能在自己的环境里编译并运行第一个程序，可以直接进 C 或现代 C++ 主课，不必先学调试和模拟。之后遇到工具问题，再回来查对应的实验或参考篇。

## C-Journey 与 ModernCPP：分别学 C 和现代 C++

[C-Journey](/projects/c-journey) 是给第一次学习编程的读者准备的 C 语言主课。[新版路线](/plans/c-journey)从搭环境和运行第一个程序开始，最后交付一个可测试、可复用的小型通用 C 库。学完想做单片机实验，可以接 ST-Forge。想继续学现代 C++，可以从下面的卷一开始。

[Tutorial_AwesomeModernCPP](/projects/tutorial-awesome-modern-cpp) 是现代 C++ 主课。即使你已经会 C 或做过嵌入式，也从[卷一](https://awesome-embedded-learning-studio.github.io/Tutorial_AwesomeModernCPP/vol1-fundamentals/)进入，熟悉的环境搭建和 C 补充可以跳过。从类型与值类别、类和模板初步往下走，再按目标选工程实践或领域应用。

所以仓库之间存在内容交叉是正常的。同一个工具，在三个仓库里干的活不一样：EmbedBox 里会用就行，C-Journey 里要懂它和链接的关系，ModernCPP 里要懂它和构建的关系。

## 工程桥梁：完整做完一件事

共同工程方法由 [aex](/projects/aex) 来讲，具体的项目我们放在独立仓库里：

- [SimpleIniParser](/projects/tutorial-cpp-simple-ini-parser)：从明确的 INI 子集出发，建立错误模型、正反测试、安装、版本和真实消费。
- [anatomy_memory](/projects/anatomy-memory)：从不变量、sanitizer 和并发检查入手，证明正确，再严谨讨论性能。
- [bareline](/projects/bareline)：用一个串口 shell 练无堆、无异常的 MCU 工程；后续由 [libestdx](/projects/libestdx) 承接。
- [CFBox](/projects/cfbox)：在 Linux userspace 中处理 POSIX 行为、差分测试、rootfs、QEMU 与真板交付。

这些项目不是所有人的统一必修课。我们把它们搭成从语言基础进入系统或嵌入式实践的不同桥梁。

## 按需补充的基础知识

- [PenguinLab](/projects/penguin-lab)：以 Linux 为例学操作系统基础，也可按问题查内核和驱动研究。
- [Tutorial_FreeRTOS](/projects/tutorial-freertos)：任务、队列、同步和调度等通用 RTOS 语义。
- [Tutorial_AwesomeHardware](/projects/tutorial-awesome-hardware)：电源、电路、器件、接口和板级调试知识。
- [Tutorial_AwesomeQt](/projects/tutorial-awesome-qt)：Qt 6 与 GUI 应用开发。
- [ZerOS](/projects/zeros)：用 C++23 在 Cortex-M3 上从零实现一个裸机 RTOS 的教学专题。

这些内容你可以在进入平台前学，也可以在 ST-Forge、imx-forge 或 rk-forge 中遇到真实问题后再回来补。

## 什么时候可以进入平台实践

我们不拿“学完整座仓库”当标准，看的是眼前的任务你能不能独立完成：

- 能使用基本命令行、Git、编译器、构建系统和调试工具。
- 能读写目标仓库需要的 C 或 C++。
- 知道遇到语言、系统或硬件缺口时去哪里补。

这几条能满足，你就可以进入 [MCU 实践](/roadmap/02-mcu/) 或 [嵌入式 Linux 实践](/roadmap/03-linux/)。
