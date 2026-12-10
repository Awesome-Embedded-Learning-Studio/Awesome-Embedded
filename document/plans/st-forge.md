---
title: "ST-Forge 规划"
---

# ST-Forge 规划

[ST-Forge][repo] 是组织的单片机实践主课。读者在 STM32F103C8T6 Blue Pill 开发板上用 C 学习 Cortex-M3 处理器怎样运行程序，再用这些知识控制芯片上的外设。讲运行时机制时，可以用 C++ 对照，主课仍用 C。

## 第二年目标

到 2027 年 12 月 8 日，读者能用 C 在 STM32F103 上理解 Cortex-M3 怎样执行程序、访问内存和处理中断，并能查阅手册、配置和验证常见外设，完成基本的单片机控制。

## 当前进展

ST-Forge 公开 `main` 的[提交 `3011ae1`][baseline] 已包含[点灯模板 `project/0_template`][template]。读者可以从这个最小工程入手，了解固件怎样构建。仓库也已有 Windows 和 WSL（Windows 上的 Linux 环境）教程。README 中计划整理的 `examples/00_blink_cmake` 与现有模板是两个路径，课程章节和配套实验仍在建设。

## 年度安排

### 前半年：理解芯片怎样工作

读者从点灯模板入手，构建固件并观察程序运行。学完这一阶段，读者能结合 C 源码和调试时看到的状态，说明 Cortex-M3 怎样执行指令和读写内存，以及遇到中断时怎样转去执行处理程序，再回到原来的程序。

### 后半年：配置常见外设，验证通信

读者用前半年学到的芯片知识读参考手册，找到控制外设的寄存器，按手册配置外设，再观察配置是否生效。遇到通信任务时，读者还要查协议资料，弄清设备怎样交换数据，并验证通信结果。

到年底，读者应能从一个基本的单片机控制需求出发，独立查资料、写 C 程序并验证结果，说明为什么这样配置，以及实际结果是否符合预期。总站按读者能完成的任务验收。具体章节、协议和实验由 ST-Forge 仓库维护，可以随教学进展调整，年度目标不指定统一的结课项目。

## 电脑和浏览器里的模拟实验

本年度由 [micro-forge][micro] 为课程配套电脑本地和浏览器模拟。本地计划用 ARM GCC 构建 ST-Forge 固件，核对 micro-forge 能运行哪些实验，并记录实际观察到的行为。浏览器端计划让暂时没有开发板的读者运行已适配的实验。ST-Forge 决定实验并负责教程和示例，micro-forge 负责模拟运行。首批网页实验和接入方式由两个项目共同确认。

我们为每个实验注明实际做到哪一步：在普通电脑上测试不依赖芯片的程序逻辑，在模拟器中验证已支持的芯片行为，或者在开发板上实测。模拟通过只记为模拟通过。实际电平、板级时序和功耗仍需在开发板上测量。

## 驱动归并

[BareMetal-Drivers][drivers] 的通用 C 器件和协议驱动后续并入 ST-Forge。通用模块要能独立构建、测试和引用，不依赖 STM32 HAL（厂商硬件抽象库）或板级寄存器。引脚、时钟和具体控制器留在平台适配层。教学例程负责讲寄存器和外设怎样工作，不再单独维护一套通用驱动。

迁移时，我们会选一个常见器件验证这种分工，用同一份驱动在电脑上通过模拟总线检查收发和错误处理，再接 STM32 后端在 Blue Pill 上实测。电脑上的结果不能证明驱动支持其他 MCU。等新仓里的资产、测试和读者入口都可用，再退役旧仓。迁移期间保留原入口，不预定删除日期。具体器件和迁移顺序由 ST-Forge 仓库安排。

[bareline][bareline] 的 C++ 串口命令行组件及配套测试和示例计划并入 [libestdx][libestdx]。新版本通过迁移验收并能独立跟做前，读者仍可使用旧入口。串口命令行不是 ST-Forge C 主课的依赖。两个旧仓的迁移均不另设年度交付。

## 从哪来，学完往哪走

读者在 [C-Journey][c-journey] 学过多文件构建和链接后，可以从 ST-Forge 的点灯模板入门。想在同一款芯片上用现代 C++ 写应用，可以对照 [ModernCPP 的 F103 教程][moderncpp]。

想了解实时操作系统如何实现，可以去 [ZerOS][zeros]。想学习引导程序和固件更新，可以去 [bootflint][bootflint]。读者可以按需接续，这两项不计入 ST-Forge 的年度验收。

## 相关链接

- [ST-Forge 项目页][project]
- [学习地图 · MCU 实践][roadmap]
- [组织路线与进行中][todo]

[repo]: https://github.com/Awesome-Embedded-Learning-Studio/ST-Forge
[baseline]: https://github.com/Awesome-Embedded-Learning-Studio/ST-Forge/commit/3011ae1505c192b68ec25edfabcd9d6ee6de0a43
[template]: https://github.com/Awesome-Embedded-Learning-Studio/ST-Forge/tree/3011ae1505c192b68ec25edfabcd9d6ee6de0a43/project/0_template
[micro]: /projects/micro-forge
[drivers]: /projects/baremetal-drivers
[bareline]: /projects/bareline
[libestdx]: /projects/libestdx
[c-journey]: /plans/c-journey
[moderncpp]: https://awesome-embedded-learning-studio.github.io/Tutorial_AwesomeModernCPP/vol8-domains/embedded/f103/
[zeros]: /projects/zeros
[bootflint]: https://github.com/Awesome-Embedded-Learning-Studio/bootflint
[project]: /projects/st-forge
[roadmap]: /roadmap/02-mcu/
[todo]: /todo/
