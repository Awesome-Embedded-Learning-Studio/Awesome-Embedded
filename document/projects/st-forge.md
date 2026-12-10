---
title: "ST-Forge"
---

# ST-Forge

> 完整课程路线见 [学习地图 · ST-Forge](/roadmap/02-mcu/st-forge)。

## 简介

面向 STM32F1 / Cortex-M3 的教学工坊，基准平台为 STM32F103C8T6 Blue Pill，使用 C、CMake、ARM GCC、OpenOCD 和 GDB。课程前半年研究 Cortex-M3 和 STM32F103 自身，后半年重点学习常见外设控制与通信协议。ARM 汇编放在架构课程里讲。

仓库已经公开，具体章节和实验由 ST-Forge 按进展调整。年度目标见 [ST-Forge 规划](/plans/st-forge)。

## 路线重点

- CMake 原生构建系统
- 不依赖 IDE
- 处理器本体、内存系统、异常与中断的架构主线
- Host、micro-forge 与 STM32F103 真板分层验证

## 前置知识

- C 语言
- CMake 基本用法

## 与 AELS 的关系

ST-Forge 是[学习地图](/roadmap/)里的单片机教学主线。[micro-forge](/projects/micro-forge) 为部分实验提供模拟验证，[RTOSHub](/projects/rtoshub) 可以按需补充 RTOS 概念。ST-Forge 后续接收 [BareMetal-Drivers](/projects/baremetal-drivers) 的通用 C 驱动，具体安排见[规划](/plans/st-forge)。想继续学 C++ 串口组件，可以按需查 [libestdx](/projects/libestdx)。

## 链接

- [GitHub 仓库](https://github.com/Awesome-Embedded-Learning-Studio/ST-Forge)
- [在线文档站](https://awesome-embedded-learning-studio.github.io/ST-Forge/)
