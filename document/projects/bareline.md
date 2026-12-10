---
title: "bareline"
---

# bareline

## 简介

零开销、header-only 的 C++23 嵌入式 shell 库，面向裸机目标（Cortex-M 级 MCU）：无堆分配、无异常、命令在编译期注册。

同一份 shell 代码既能在 STM32F103 真机的 USART 上运行，也能在 host PC 的 stdin/stdout 上运行。能力上覆盖行输入归一化（`\n` / `\r\n` / lone-CR）、零拷贝分词、编译期命令注册与双分派（小列表 fold-expression / 大列表 constexpr 哈希）、后端 IO 抽象与 expected 错误上报；接口细节与示例以仓库文档为准。

## 与 AELS 的关系

shell、主机测试和 Blue Pill 串口示例计划并入 [libestdx](/projects/libestdx)。新版本能独立跟做后再退役旧仓；在这之前仍可从这里跑现有例程。[ST-Forge](/projects/st-forge) 的 C 主课不依赖 shell。

## 链接

- [GitHub 仓库](https://github.com/Awesome-Embedded-Learning-Studio/bareline)
