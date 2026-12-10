---
title: "ST-Forge · STM32F1 / ARM Cortex-M3"
---

# ST-Forge · STM32F1 / ARM Cortex-M3

ST-Forge 是单片机实践主课。读者用 C 在 **STM32F103C8T6 Blue Pill** 开发板上学习 Cortex-M3 处理器怎样工作，再用这些知识配置和验证常见外设。

公开仓库已有 Windows 与 WSL 环境教程和[点灯模板][template]。如果你已学会编译和链接多文件 C 程序，可以从模板入手，读启动代码、链接脚本和 `main.c`，再按仓内教程构建固件。课程章节和配套实验仍在建设，下方是学习大纲。

## 固定范围

- 基准芯片是 STM32F103C8T6，基准板是 Blue Pill。当前路线不扩到 STM32F4、F7、H7 等系列。
- 课程以 C 为主，讲运行时机制时可用 C++ 对照。现代 C++ 的外设抽象留作远期选修，不与 C 主线并行维护。
- 读者用 CMake 和 ARM GCC 构建固件，用 OpenOCD、GDB 和 ST-Link 在开发板上调试。STM32CubeMX、MDK 和其他商业工具只用来对照不同开发方式。

## 教学方法

读者先认识 STM32F103 里的处理器、存储器、总线、时钟和外设怎样配合。读外设手册时，读者可以按地址找到寄存器，再通过开发板上的电平、边沿或通信波形检查写寄存器后的效果。

## 课程路线

| 大纲主题 | 内容 |
|---|---|
| 序章与工具链 | 配环境，构建并调试最小工程 |
| 处理器本体 | 寄存器组、流水线、指令集 |
| 内存系统 | 内存地址怎样分配，总线怎样连接，怎样通过位带访问单个位 |
| 异常与中断 | 硬件怎样保存现场，怎样衔接相邻的中断处理，以及中断控制器 NVIC 怎样工作 |
| 启动与时钟 | 读启动文件，理解时钟树怎样给处理器和外设分配时钟 |
| 链接与运行时 | 读链接脚本，弄清程序各部分放在内存的什么位置 |
| 调试系统 | SWD 调试接口、断点和周期计数器 |
| 常见外设与通信 | 查手册和协议资料，配置外设并验证收发结果 |
| 实时操作系统（RTOS）的架构视角 | 用 PendSV 异常理解任务上下文切换 |

ARM 汇编穿插在架构主题里。读者要能看懂反汇编和启动文件，并写出小段汇编函数，主课程序仍用 C。学到外设后，可以选一个有验证记录的实验，查手册、改代码并观察结果。课程不指定统一的结课项目。

## 验证环境

| 环境 | 可以验证的内容 |
|---|---|
| 普通电脑 | 消抖、环形缓冲区、命令与协议解析、CRC 校验、状态机等不依赖芯片的逻辑 |
| micro-forge | 已实现并验证的 Cortex-M3 启动、中断和外设行为。支持范围包括 NVIC、SysTick、RCC、GPIO、USART1、TIM2、AFIO 和 EXTI |
| STM32F103 开发板 | SWD、实际电平与波形、真实 Flash 擦写、低功耗、固件更新和板上调度等需要接板测试的行为 |

没有开发板，你可以在电脑上练不依赖芯片的程序逻辑。用 micro-forge 跑固件实验时，请核对它实际支持和验证过的行为。ST-Forge 的 GCC 固件适配与浏览器实验仍在计划中。模拟结果不能代替开发板上的电气、时序和功耗测量。

## 与其他仓库的关系

| 仓库 | 职责 |
|---|---|
| ST-Forge | 维护 C 主课、Blue Pill 工程和开发板验证，后续接收通用 C 驱动 |
| [micro-forge][micro] | 模拟已支持的 STM32F103 行为，提供运行追踪 |
| [BareMetal-Drivers][drivers] | 将通用器件与协议驱动迁入 ST-Forge，迁移验收前保留原入口 |
| [RTOSHub][rtoshub] | 可按需查阅现有 FreeRTOS 教程，在普通电脑上观察任务、队列与调度。新版的 FreeRTOS 与 RT-Thread 独立课程仍在规划中 |

读者用寄存器例程学习外设原理，也可以独立引用通用驱动模块。引脚、时钟和控制器由平台适配层处理。C++ 串口命令行组件计划从 [bareline][bareline] 迁入 [libestdx][libestdx]，迁移验收前仍可用原入口。C 主课不依赖这个组件。

## 远期选修与不做事项

主线稳定后，再评估 OLED、RTC 完整实验、红外、单一传感器、CAN、RS485、SD/FATFS、USB Device、其他 STM32F1 容量与封装，以及现代 C++ 寄存器抽象。

DAC、FSMC LCD、触摸屏、摄像头、外部 SRAM 和手写识别等内容，受 Blue Pill 的硬件条件或课程范围限制，不纳入当前课程。

## 链接

- [ST-Forge 项目页][project]
- [ST-Forge GitHub 仓库][repo]
- [ST-Forge 课程建设规划][plan]

[template]: https://github.com/Awesome-Embedded-Learning-Studio/ST-Forge/tree/3011ae1505c192b68ec25edfabcd9d6ee6de0a43/project/0_template
[plan]: /plans/st-forge
[project]: /projects/st-forge
[repo]: https://github.com/Awesome-Embedded-Learning-Studio/ST-Forge
[micro]: /projects/micro-forge
[drivers]: /projects/baremetal-drivers
[rtoshub]: /projects/rtoshub
[bareline]: /projects/bareline
[libestdx]: /projects/libestdx
