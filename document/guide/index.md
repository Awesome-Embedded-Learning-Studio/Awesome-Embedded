---
title: "我该从哪里开始？"
---

# 我该从哪里开始？

AELS 没有一场必须全部通过的入学考试。先找到眼下缺少的能力，从能够运行和验证的最小内容开始。进入真实项目之后，随时可以回来补更深的语言、系统和硬件知识。

完整关系见 [学习地图](/roadmap/)，所有仓库及其当前边界见 [仓库目录](/projects/)。

## 我们面向谁？

我们主要面向学生和想继续学习的上班族，优先照顾汇编、C、C++ 和 Python，教学重点是 C++。每条学习路线都要写明没有开发板可以做到哪一步，读者做到那里就算跟上了。

当然，笔者不是高手，自己也有班上，维护比较吃力，所以注定我们的内容不会特别特别特别的高级和深入。那是之后我们更加长久的规划了

## 我还不熟悉开发工具

从 [EmbedBox](/projects/embedbox) 开始。目标不是一次弄懂 GCC、ELF、CMake 或 QEMU 的全部原理，而是先会使用终端、Git、编译器、调试器和基本构建工具，能够独立运行后续示例。

当工具已经够用，就进入与你当前语言方向相符的内容：

- 学 C：进入 [C-Journey](/projects/c-journey)。
- 学 C++：进入 [Tutorial_AwesomeModernCPP](/projects/tutorial-awesome-modern-cpp)。

如果工具本来就会用，可以跳过 EmbedBox，直接从语言或平台仓库开始，遇到缺口再回来补。

## 我想学 C 或现代 C++

[C-Journey](/projects/c-journey) 面向第一次学编程的读者。[新版路线](/plans/c-journey)从运行第一个 C 程序讲到交付一个可测试、可复用的小型通用 C 库。[Tutorial_AwesomeModernCPP](/projects/tutorial-awesome-modern-cpp) 是现代 C++ 主课，读者从卷一进入，再按目标选择工程实践或领域应用。

两者与 EmbedBox 的分工是明确的：EmbedBox 解决“先会使用”，语言仓库解决“为了写好这门语言，需要理解到什么程度”。

如果想继续练习 C++ 工程交付，可以从 [aex](/projects/aex) 及其工程项目进入。

## 我想学习系统和操作系统基本功

- 操作系统基础和 Linux 研究：从 [PenguinLab](/projects/penguin-lab) 入门，或按问题查内核、驱动和上游进展。
- 想在电脑上学实时操作系统（RTOS）的任务、队列、同步和调度，可以选 [RTOSHub](/projects/rtoshub)。想看内核怎样实现这些机制，可以直接读 [ZerOS](/projects/zeros)。想了解 STM32 上的任务切换，可以查 [ST-Forge 的课程大纲](/roadmap/02-mcu/st-forge)。
- 用现代 C++ 从零理解一个操作系统：进入 [Cinux-Book](/projects/cinux-book)。想直接看前沿代码，则进入 [Cinux](/projects/cinux)。

这些内容可以先学，也可以在平台实践中遇到问题后再回来补，没有统一的先后顺序要求。

## 我想进入真实嵌入式平台

- STM32：从 [ST-Forge](/roadmap/02-mcu/) 选一个实验，遇到 C 或构建工具的问题再回来查。仓库正在逐步建设课程、模拟与开发板验证，不预设统一结课项目。
- i.MX6ULL：可以从 [imx-forge](/roadmap/03-linux/imx-forge) 直接入门，从试跑系统学到镜像交付。
- Rockchip：可以从 [rk-forge](/roadmap/03-linux/rk-forge) 的共同基础入门，再选手头的板做项目。无需先学 i.MX6ULL。

## 我想看真实产品或参与建设

产品仓库不在学习地图中排成“毕业下一站”。可以在 [仓库目录](/projects/) 切换到“产品线”筛选，查看 Cinux、CFDesktop、QuarkWidgets 等真实代码。想学 C++ 工程做法，可以从教学线进入 [aex](/projects/aex)。想参与内容、验证或工程建设，则查看 [贡献指南](/contributing/)。

> Keep it small, make it fun.
