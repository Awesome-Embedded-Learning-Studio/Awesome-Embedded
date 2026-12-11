---
title: "工具、语言与工程基础"
---

# 工具、语言与工程基础

我们把工具一件件配到能用，接着围绕语言看它背后的机制，最后把语言知识送进一个能测试、安装、发布、交给下游消费的工程。

## EmbedBox：练开发工具，遇到问题回来查

[EmbedBox](/projects/embedbox) 用同一个小程序带你练习终端、构建和调试。Windows 上可以用 WSL2，Linux 上可以直接用本机环境。想接着练嵌入式工具，再用交叉编译器生成 ARM 程序，在 QEMU 模拟器里看它的串口输出。[EmbedBox 规划](/plans/embedbox)列了各段的验收和后续去向。

如果你已经能在自己的环境里编译并运行第一个程序，可以直接进 C 或现代 C++ 主课，不必先学调试和模拟。之后遇到工具问题，再回来查对应的实验或参考篇。

## C-Journey 与 ModernCPP：分别学 C 和现代 C++

[C-Journey](/projects/c-journey) 是给第一次学习编程的读者准备的 C 语言主课。[新版路线](/plans/c-journey)计划从搭环境和运行第一个程序讲到交付一个可测试、可复用的小型 C 库。新版内容尚未合入主线，当前的跟学入口见项目页。学会把多个 C 文件编译并链接成一个程序后，就可以用 [ST-Forge 的点灯模板](/roadmap/02-mcu/st-forge)练习固件构建，不必等到做完 C 库。想学现代 C++，可以接下面的卷一。

[Tutorial_AwesomeModernCPP](/projects/tutorial-awesome-modern-cpp) 是现代 C++ 主课。即使你已经会 C 或做过嵌入式，也从[卷一](https://awesome-embedded-learning-studio.github.io/Tutorial_AwesomeModernCPP/vol1-fundamentals/)进入，熟悉的环境搭建和 C 补充可以跳过。从类型与值类别、类和模板初步往下走，再按目标选工程实践或领域应用。

学过现代 C++ 的基础后，可以按目标选下一步：跟 [F103 教程](/roadmap/02-mcu/)写单片机应用，从 [Cinux-Book](/roadmap/04-specialty/)学操作系统实现，或选下面的工程项目练构建与交付。遇到工具问题再回 EmbedBox 查。

## 工程桥梁：完整做完一件事

想通过示例学 C++ 工程实践，可以从 [aex 的视频和共享基础库](/projects/aex)入手。配置文件和内存专题各自在独立仓库里维护。aex 可以选用已有的研究案例，不要求专题仓交付统一的项目：

- [SimpleIniParser](/projects/tutorial-cpp-simple-ini-parser)：用现有解析器和视频学怎样读取 INI 配置文件。想继续研究，可以用小样例比较不同实现处理重复键的方式。
- [anatomy_memory](/projects/anatomy-memory)：用现有分配器和内存池观察内存如何分配、回收与复用。需要比较性能时，再看测试条件和结果。
- [bareline](/projects/bareline)：用一个串口 shell 练无堆、无异常的 MCU 工程。相关组件计划迁入 [libestdx](/projects/libestdx)。
- [CFBox](/projects/cfbox)：在 Linux userspace 中处理 POSIX 行为、差分测试、rootfs、QEMU 与真板交付。

这些项目不是所有人的统一必修课。我们把它们搭成从语言基础进入系统或嵌入式实践的不同桥梁。

## 按需补充的基础知识

- [PenguinLab](/projects/penguin-lab)：以 Linux 为例学操作系统基础，也可按问题查内核和驱动研究。
- [RTOSHub](/projects/rtoshub)：在电脑上学任务、队列、同步和调度。新版计划提供 FreeRTOS 和 RT-Thread 两条独立课程。
- [Tutorial_AwesomeHardware](/projects/tutorial-awesome-hardware)：电源、电路、器件、接口和板级调试知识。
- [Tutorial_AwesomeQt](/projects/tutorial-awesome-qt)：会写基本的 C++ 程序后，可以从新版 Qt 6 入门搭环境、做出第一个窗口。再往下可以选读源码分析，或等[桌面项目路线](/plans/tutorial-awesome-qt)发布后跟做一个 Qt Widgets 项目，再独立开发自己的 GUI 程序，从源码构建并运行。
- [ZerOS](/projects/zeros)：AELS 自主维护的 C++23 裸机实时操作系统，适合按需研究任务切换和定时器的实现。

这些内容你可以在进入平台前学，也可以在 ST-Forge、imx-forge 或 rk-forge 中遇到真实问题后再回来补。

## 按手头的任务进入平台实践

你可以直接挑一个 [MCU 实验](/roadmap/02-mcu/) 或从 [嵌入式 Linux 实践](/roadmap/03-linux/) 选一块板。工具和语言要求看具体实验：例如要改一段 STM32 示例，就查怎样编译和调试那段 C 代码。如果实验用到了你还不熟悉的工具或语言知识，再回本页找对应资料。
