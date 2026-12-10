---
title: "libestdx"
---

## 简介

C++23 编写的嵌入式器件驱动库（EmbededStdExtension），面向 STM32F103C8T6 等单片机目标。构建走 arm-none-eabi-gcc 加 CMake 加 Ninja，仿真验证依赖 Renode。仓库从教程主线解耦出来，需要的人浅克隆取用即可，不必拉下整座教程仓。

## 与 AELS 的关系

libestdx 和 [Tutorial_AwesomeModernCPP](/projects/tutorial-awesome-modern-cpp) 的 F103 教程联动，把现代 C++ 的写法做成可复用的器件组件。后续接收 [bareline](/projects/bareline) 的无堆、无异常串口 shell，同步迁入主机测试和 Blue Pill 示例。验收时 shell 能脱离 STM32 HAL 做主机回归，接入 Blue Pill 串口后能查询帮助和控制 LED。

库按 [ST-Forge](/projects/st-forge) 和 ModernCPP 嵌入式教程的实际需要补驱动与验证。ST-Forge 读者可以选读 C++ 实现，C 主课不依赖本库。

## 链接

- [GitHub 仓库](https://github.com/Awesome-Embedded-Learning-Studio/libestdx)
