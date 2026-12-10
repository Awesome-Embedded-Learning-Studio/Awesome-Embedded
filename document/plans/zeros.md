---
title: "ZerOS 规划"
---

# ZerOS 规划

ZerOS 是 AELS 自主维护的实时操作系统。我们用 C++23 编写裸机内核。我们按独立环境（freestanding）的要求构建内核，使它不依赖操作系统提供的运行环境。读者可以用它研究任务切换和中断如何唤醒任务。

## 第二年目标

- 第二年保持 Cortex-M3 基线可用，在一块 Cortex-M4 开发板上验证任务切换、定时唤醒和中断交接，并在 Linux 与原生 Windows 上复做同一份无板任务实验。

## 当前进展

我们以[公开主分支的提交 `6c0a4f7`](https://github.com/Awesome-Embedded-Learning-Studio/ZerOS/commit/6c0a4f73314513d6326fe4b5cc56fe00c3eb325b)为核对依据。读者在该版本的仓库首页可以找到四类入口：

- 桌面单元测试，用来检查内核逻辑。
- Renode 模拟器，可在电脑上运行固件。
- QEMU 模拟器，可运行面向 `mps2-an385` 的固件。
- STM32F103 Blue Pill 开发板，用来运行和观测板上的 Cortex-M3 固件。

我们继续维护这四类入口，并以 Cortex-M3 为当前的固件基线。读者用 [CMake 构建配置](https://github.com/Awesome-Embedded-Learning-Studio/ZerOS/blob/6c0a4f73314513d6326fe4b5cc56fe00c3eb325b/CMakeLists.txt)里的 `ZEROS_BUILD_TESTS=ON` 只构建桌面单元测试。要构建可在目标设备上运行的固件，读者需另用构建目录和 Arm 交叉工具链。新增的任务实验会沿用独立的构建配置。

## 无需开发板的任务实验

我们会先补齐单元测试，再提供一个能直接在 Linux 和原生 Windows 上启动的任务实验程序。读者运行的是电脑上的程序，不是给 Renode 或 QEMU 准备的固件。两边都不需要开发板或固件工具链，Windows 也不需要 WSL。

我们让任务实验和测试都由事件推动。读者可以推进模拟时钟或注入事件，由此核对任务切换、定时到期和唤醒的顺序。验收时，我们记录两边的运行入口与事件日志，用同样的输入检查两端的输出顺序是否一致。我们不让实验结果依赖桌面系统的线程调度或真正经过的时间。

我们把桌面单测、任务实验、模拟器运行和板上测试的结果分别记录。读者可以用桌面实验验证规则和事件顺序，但我们不提供实时保证。我们只在目标硬件上测量任务切换开销、中断延迟和定时精度。

## 在一块 Cortex-M4 开发板上完成移植

我们保留 Cortex-M3 基线，并完成 Cortex-M4 上的开发板移植。我们推荐 STM32F407，也允许选用能通过相同验收的 Cortex-M4 开发板。我们会记录板型、构建、烧录和观测方法，供读者复现下列行为：

- 两个任务发生切换后，仍能各自恢复运行。
- 定时器到期后，指定任务按预期唤醒。
- 中断服务程序（ISR）发出通知或投递消息，后续工作由任务执行。

如果我们为这次移植启用了浮点单元（FPU），就让两个使用 FPU 的任务在切换后核对各自的浮点状态。没有启用或没有提供支持的移植无需跑这项测试，但我们会注明支持范围。

## Cortex-A 可选探索

有余力的话，我们可以在 QEMU 上验证单核 Cortex-A。我们只要求观察到定时器中断触发的任务切换，并留下可重复的步骤和结果。我们不把这项实验列入年度验收。我们也不要求实体开发板、对称多处理（SMP）或任务隔离。

## 教程与范围

想学 RTOS 用法的读者可以去 [RTOSHub 项目页](/projects/rtoshub)。想自己实现内核的读者可以接着看 [Tutorial_AwesomeModernCPP 的 ZerOS 内核实现连载](https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/blob/7be720b5d5261bf948520a367b60e28858b62db7/documents/vol8-domains/embedded/zeros/index.md)。我们保留连载已有的版本和提交链接。我们会为新增或修改的篇章保留双向链接。教程和源码通过固定的提交或版本标签互相指向，读者也能从旧篇章找到同一版代码。

我们不以大范围兼容 FreeRTOS 接口为目标。我们也不安排 ABI 兼容工作。ABI 指编译产物之间的调用和数据约定。我们不安排改动 bootflint 引导器。移植和实验沿用 ZerOS 自己的构建与验证入口。

## 参考资料

- [ZerOS 项目页](/projects/zeros)
- [ZerOS 公共仓库](https://github.com/Awesome-Embedded-Learning-Studio/ZerOS)
