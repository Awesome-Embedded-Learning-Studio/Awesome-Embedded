---
title: "Cinux：产品与教学重放"
---

# Cinux：产品与教学重放

想亲手写操作系统，可以从 Cinux-Book 开始。你会读和构建 C 或 C++ 程序，就可以按导读补汇编和计算机体系结构。需要补语言基础时，可以回到 [C-Journey 或 ModernCPP](/roadmap/01-fundamentals/)。单片机和嵌入式 Linux 都是独立路线。

## Cinux：继续探索前沿代码

[Cinux](/projects/cinux) 用 C++23 探索 x86-64 操作系统，从启动、内存、中断和调度一路走进用户态、文件系统与 GUI。我们拿它快速验证新的设计和系统能力，不要求每次变更都同步展开成教学章节。

不依赖现成操作系统就能用的基础类型和容器，仍在 Cinux 主仓维护。读者可以沿用 GCC 工具链。Cinux 的自编译指在 Cinux 里运行 GCC 来编译 Cinux 自己。

## Cinux-Book：稳定教学重放

打开 [Cinux-Book 从引导到桌面的教程][journey]，从 x86-64 电脑的引导代码读起，接着学内存、中断和调度，再写用户态程序。你可以在 QEMU 模拟器里跟做，不需要开发板。Cinux 主仓验证新设计，Cinux-Book 选稳定版本做教程。跟做时核对章节注明的基础知识、源码版本和工具链，用同版命令构建和启动，再对照预期输出与已知限制。

不用等新的交付，就能用现有教程的整盘镜像开始学。课程里的浏览器实验接入仍在计划中。另一条[计划中的 QEMU 路线](/plans/cinux)会用 bootflint 装载独立内核，再让 Cinux 挂载 lightroot 组装的根文件系统（启动后使用的程序、配置和目录），进入 CFBox 的命令行。图形部分计划在同一套 Cinux 环境里启动由 visor 支持的 vesper 桌面，再打开并操作一个 CFDesktop 独立应用。

## 开发板上的 Cinux

Cinux 已有用于 Cortex-A7 的 [ARMv7 端口][armv7]，目前的运行记录来自 [QEMU][armv7-qemu]。开发板上的目标是沿用现成 U-Boot，在 i.MX6ULL 上装载 Cinux，进到命令行并运行一个自写用户程序。这个实验不依赖 bootflint 的板上引导。Cinux 的板上记录可用后，读者可以和 [imx-forge](/roadmap/03-linux/imx-forge) 的 Linux 启动记录对照，比较两套系统怎样接手启动和运行用户程序。

## 与其他系统仓库的关系

- [PenguinLab](/projects/penguin-lab) 观察真实 Linux 内核和通用系统机制，Cinux 从零实现一个可运行的实验操作系统。
- [CFBox](/projects/cfbox) 研究 Linux userspace 与 Unix 工具，Cinux 同时面对内核 ABI 与自己的用户态。
- [Tutorial_AwesomeModernCPP](/projects/tutorial-awesome-modern-cpp) 提供现代 C++ 深度。

这些仓库互相提供知识和工程参照，我们不把它们合并成一条强制顺序。

## AI 推理选读

想在普通电脑上学习 AI 推理，可以从 [eai 的讲义和 C++ 示例](/plans/eai#当前进展)入手。线性回归已有配套代码，也可以对照 [ModernCPP 的 TinyInferCpp 实验][tinyinfer]，学 C++ 怎样实现全连接层。可复做的完整推理项目与嵌入式部署说明是后续目标。等你要在设备上验证时，再按实际硬件选平台。这个专题可以独立选学。

[journey]: https://awesome-embedded-learning-studio.github.io/Cinux-Book/journey/
[armv7]: https://github.com/Awesome-Embedded-Learning-Studio/Cinux/blob/d4df1fc399ce9c7ba5415f3dbcefa7acfc374cd7/document/notes/2026-11-12-armv7-bringup.md#L18-L49
[armv7-qemu]: https://github.com/Awesome-Embedded-Learning-Studio/Cinux/blob/d4df1fc399ce9c7ba5415f3dbcefa7acfc374cd7/cmake/qemu/armv7/run.cmake#L119-L150
[tinyinfer]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/blob/7be720b5/documents/vol8-domains/ai/tiny_ml/stage2/index.md
