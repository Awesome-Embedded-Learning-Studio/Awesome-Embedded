---
title: "MCU 实践"
---

# MCU 实践

想学单片机（MCU），可以从 [ST-Forge 的 STM32F103 学习路线](/roadmap/02-mcu/st-forge) 选实验。你可以边做边补实验用到的 C 语言和构建工具。

## 当前主线：ST-Forge

从现有环境教程和点灯模板入手，用 C 了解 Cortex-M3 怎样执行程序、访问内存和处理中断，再查手册配置外设并验证通信。学过 [C 语言的多文件构建与链接](/roadmap/01-fundamentals/)，就可以试着读模板里的启动代码和链接脚本，看看程序怎样运行到 `main.c`。课程章节和配套实验仍在建设。

## 同一款芯片的 C++ 应用路线

如果你想在 STM32F103 上写现代 C++ 应用，可以跟 [ModernCPP 的 F103 教程][f103]，在 HAL（厂商的硬件抽象库）上写应用代码，用 Renode 模拟器运行，不必买板。已有内容包括时间站和模式站的日志系列，I2C 和换芯片站仍是占位。你可以把它和 ST-Forge 对照：ST-Forge 讲芯片和外设怎样工作，F103 教程讲如何组织应用。

## 周围的支持仓库

按需要查阅配套工具和资料，不必按表格顺序学习。

| 仓库 | 对 ST-Forge 的作用 | 边界 |
|---|---|---|
| [micro-forge](/projects/micro-forge) | 为受支持的 STM32F103 固件提供模拟、故障注入和自动化验证入口 | 模拟仅覆盖已实现并验证的行为 |
| [RTOSHub](/projects/rtoshub) | 可用现有 FreeRTOS 示例在电脑上学习任务、队列、同步和调度。新版计划提供 FreeRTOS 和 RT-Thread 两条独立课程 | 可按需选读。电脑实验不能验证 STM32 上的实时性、移植和外设行为 |
| [Tutorial_AwesomeHardware](/projects/tutorial-awesome-hardware) | 补充读手册、电源、电路、接口和板级调试知识 | 当前 MCU 硬件内容仍在逐步建设 |
| [BareMetal-Drivers](/projects/baremetal-drivers) | 通用 C 器件与协议驱动，后续并入 ST-Forge | 通用层不绑定 STM32，现有入口暂留 |
| [bareline](/projects/bareline) | 无堆、无异常的 C++ 串口 shell，后续并入 libestdx | 迁移验收前继续用现有入口 |
| [libestdx](/projects/libestdx) | ModernCPP 的 C++23 器件组件，后续承接串口 shell | 是 C++ 选读，不作为 ST-Forge C 主课的前置 |

## 怎样验证实验

读者可以在普通电脑上测试不依赖芯片的逻辑，在 micro-forge 里验证它已支持的芯片行为，再按实验需要到 STM32F103 开发板实测。实际电平、通信时序、功耗、模拟信号和板级兼容要在开发板上验证。每个实验只记录实际通过的环境，不要求所有实验都用同一套验证步骤。

ST-Forge 计划用 micro-forge 验证由 GCC 构建的课程固件，也计划在网页上接入已适配的实验。现在你可以按各实验注明的环境选题。

## 学完基础后可以选哪条路

如果想自己写实时操作系统（RTOS），可以跟 [ZerOS 内核实现连载][zeros]，按教程对应的提交练习任务切换和定时唤醒。没有开发板也可以从 [ZerOS](/projects/zeros) 的桌面单元测试、Renode 或 QEMU 入口开始。只想学会使用 RTOS，可以选 RTOSHub，不用跟写内核。

想自己写引导程序，可以跟 [bootflint 的复位与串口教程][bootflint]。你可以在 QEMU 模拟的 Cortex-M3 上检查预期的串口输出，看看芯片复位后怎样进入自己的代码。让引导程序启动独立构建的应用、通过串口校验和更新镜像，仍是 [bootflint 的计划](/plans/bootflint)。串口更新要在 Blue Pill 上验证。你不用做完 x86-64 或 i.MX6ULL 的引导实验才来学 Cortex-M。

[f103]: https://awesome-embedded-learning-studio.github.io/Tutorial_AwesomeModernCPP/vol8-domains/embedded/f103/
[zeros]: https://awesome-embedded-learning-studio.github.io/Tutorial_AwesomeModernCPP/vol8-domains/embedded/zeros/
[bootflint]: https://github.com/Awesome-Embedded-Learning-Studio/bootflint/blob/f93968417d5340351c64460f9a6571eef2b641ff/document/journey/index.md
