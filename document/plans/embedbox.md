---
title: "EmbedBox 规划"
---

# EmbedBox 规划

[**EmbedBox**][repo] 是 AELS 的工具实训课，也是各仓读者遇到工具问题时可以回查的地方。课程围绕一个小程序，让读者亲手构建、运行和调试，再用交叉编译器为另一种处理器生成程序。C 和现代 C++ 的写法分别由 C-Journey 和 TAMCPP 讲，读者可以边学语言边回来补工具。

## 第二年目标

到 2027 年 12 月 8 日，读者能在普通电脑上搭建并使用适合自己的开发调试环境，独立构建、运行和调试一个小程序。继续走嵌入式工具路线的读者，能为 ARM 生成程序，并在不买开发板的情况下，用 QEMU 跑出预期的串口输出。

## 当前进展

以下状态以公开主分支的[提交 `3d580cf`][baseline]为核对依据。

- [「一个程序的一生」][journey]已有从环境检查、本地构建和 GDB 调试，到[交叉编译后在 QEMU 里看串口输出][qemu-uart]的实验。Git、编辑器和实验安全也有对应章节。
- [持续集成][ci]配置了在 Ubuntu 上核对正文命令与验证脚本并重跑实验。编辑器交互和实验安全由教程标为人工走查项。Ubuntu 的自动验证结果不能代替对其他环境的实测。
- 公开主分支已有分工具查阅的文章。[主线索引][journey]仍将参考篇标为建设中，本年按实验和下游课程的实际需求补充。

## 第二年的建设方向

### 在自己的环境里完成开发和调试

Windows 用户可以使用 WSL2，也就是 Windows 上的 Linux 环境。Linux 用户可以用本机环境。读者能确认命令该在哪个终端敲、项目目录在哪，再在同一环境里取代码、编译并运行。调试时能用 GDB 暂停程序，查看变量，并继续运行。课程标明已验证的环境和工具版本，不把安装成功当作验收完成。

### 让无板实验可以独立重跑

保留现有的贯穿实验。每站写清要装什么、做完怎么看结果、失败从哪一步查。沿用主线的自动重跑，把需要人工操作的部分单独标明。无板路线的验收是为 ARM 构建程序，在 QEMU 模拟器里看到约定的串口输出。该结果不代表开发板已经实测。

### 给语言主课和平台课程留出入口

能在自己的环境里编译并运行第一个程序，就可以去 [C-Journey](/projects/c-journey) 或 [TAMCPP](/projects/tutorial-awesome-modern-cpp)。不必先学完调试、交叉编译和模拟。想做 STM32 实验的读者可以从无板路线接到 [ST-Forge](/projects/st-forge) 的点灯模板。想做嵌入式 Linux 的读者按 [imx-forge](/projects/imx-forge) 的环境要求补工具，裸机模拟不作为前置。

### 按读者遇到的问题补参考篇

优先覆盖主线和下游课程里实际用到的工具，从命令找不到、链接失败、调试时看不到变量这类问题出发。每篇交代怎样检查原因、看到什么算恢复，以及处理完回哪一站继续。

## 计划范围

实验主线是本年必交付，参考篇不要求做成覆盖所有工具的完整手册。工具原理讲到足以读懂实验结果和处理常见错误为止。芯片外设和深入的系统机制留给对应课程，具体改哪些章节和脚本由 EmbedBox 仓内计划安排。

## 相关链接

- [EmbedBox 项目页](/projects/embedbox)
- [在线文档站][site]
- [学习地图 · 工具、语言与工程基础](/roadmap/01-fundamentals/)
- [路线与进行中](/todo/)

[repo]: https://github.com/Awesome-Embedded-Learning-Studio/EmbedBox
[site]: https://awesome-embedded-learning-studio.github.io/EmbedBox/
[baseline]: https://github.com/Awesome-Embedded-Learning-Studio/EmbedBox/commit/3d580cf3566fe9851fa331c0f621b476eca06c3f
[journey]: https://github.com/Awesome-Embedded-Learning-Studio/EmbedBox/blob/3d580cf/tutorial/journey/index.md
[qemu-uart]: https://github.com/Awesome-Embedded-Learning-Studio/EmbedBox/blob/3d580cf/tutorial/journey/06-qemu-uart.md
[ci]: https://github.com/Awesome-Embedded-Learning-Studio/EmbedBox/blob/3d580cf/.github/workflows/build-check.yml
