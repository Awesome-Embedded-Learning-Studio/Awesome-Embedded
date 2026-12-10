---
title: "BareMetal-Drivers"
---

# BareMetal-Drivers

## 简介

通用裸机 C 驱动与器件资产库，已有 GPIO、I2C 和 OLED 等代码，现有板级实现以 STM32 为主。

后续并入 [ST-Forge](/projects/st-forge) 的通用驱动模块。器件与协议代码保持平台无关，具体控制器由适配层处理。迁移和验证还未完成，旧仓入口暂留。

## 前置知识

- C 语言编程
- 基本数字电路知识
- 单片机架构基础（寄存器、中断）

## 与 AELS 的关系

[ST-Forge](/projects/st-forge) 是首个课程使用和真板验证场景。迁入的通用驱动仍能供其他裸机工程独立引用。验收和入口切换见 [ST-Forge 规划](/plans/st-forge)。

## 链接

- [GitHub 仓库](https://github.com/Awesome-Embedded-Learning-Studio/BareMetal-Drivers)
