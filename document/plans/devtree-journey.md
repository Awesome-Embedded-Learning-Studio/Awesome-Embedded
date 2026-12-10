---
title: "devtree-journey 规划"
---

# devtree-journey 规划

[devtree-journey][repo] 是 AELS 面向 Linux 与 U-Boot 的设备树实训仓。读者学会修改硬件描述、核对系统实际加载的设备树，并排查设备为什么没有出现。仓内的 `edtc` 则用来练习自己解析设备树源码和生成编译产物，长期目标是替换设备树编译器 `dtc`。

## 第二年目标

到 2027 年 12 月 8 日，devtree-journey 交付一条不需要开发板的设备树实训。读者能修改、编译和检查设备树，在 QEMU 中核对 Linux 实际使用的树，定位并修复一个设备没有出现的问题，再复验结果。edtc 能独立替换毕业实验里的 dtc 编译步骤，两者产物的节点、属性和引用关系一致，Linux 中设备启用和禁用的结果也一致。

## 当前进展

以下情况以公开主分支的[提交 `0ad991c`][baseline]为准。

- [课程入口][course]已有从首次编译到毕业排错的十四组实验。实验注明工具版本、命令和预期结果，已有记录以 `dtc` v1.8.1 为基准。
- [运行时设备树一章][qemu-runtime]记录了在 ARM64 QEMU 中启动 Linux 并导出内核实际使用的设备树。[毕业实验][grad-lab]已经给出按层排查的案例，其中禁用设备节点对内核枚举的影响仍是推演，尚未在这项实验里运行核对。
- [`edtc` 的构建入口][edtc-build]目前只接上文件读取和起步示例。[编译器一卷][edtc-roadmap]已经讨论解析与输出的设计，公开主线还没有能替换 `dtc` 的编译器。

## 第二年的交付

### 无板设备树实训

从文本形式的设备树源码（DTS）入手，用 `dtc` 生成供启动程序或内核读取的二进制文件（DTB）。读者检查产物是否包含预期的节点与属性，并区分编译成功、满足设备描述的属性约定、内核实际加载并使用这份树这几件事。

毕业实验沿用 QEMU（用电脑模拟目标机器）。选择一个不影响启动的外设，观察设备节点禁用和恢复时的差异。读者从编译产物查到 Linux 的运行时设备树和设备登记结果，定位故障并重跑，留下修复前后的对照。实验记录所用的内核、机型、工具版本和观察范围。具体外设由仓内选定。

### 用 edtc 替换毕业实验的编译步骤

从读取现成 DTB 入手，再自己解析 DTS 的节点、属性和标签引用，生成可供 Linux 使用的 DTB。教清哪些写法已支持。遇到不支持的输入要明确报错，不静默丢掉属性或引用。

`edtc` 不调用 `dtc` 代为编译。测试时仍用 `dtc` 编译同一份源码作参照，核对节点、属性值和引用指向。用两种工具的产物分别在同一 QEMU 机型和内核下启动，复验设备启用和禁用的行为。二进制不必逐字节一致，主线也保留使用 `dtc` 的跟做入口。

## 与其他仓的交接

- [imx-forge](/projects/imx-forge) 和 [rk-forge](/projects/rk-forge) 负责各自开发板的配置和实测。读者可以用这里的排查方法核对自己的板级配置，无板结果不替代板上记录。
- U-Boot 部分讲它自己用的树和交给 Linux 的树为什么可能不同。QEMU 直启绕过 U-Boot，引导交接的实测另记。引导程序的源码读法见 [bootflint](/plans/bootflint)。

## 计划范围

本年只要求 `edtc` 替换毕业实验的编译步骤。接入 Linux 或 U-Boot 的实际构建、补齐语法和命令行兼容，留给后续版本。章节取舍、实现顺序和测试方式由 devtree-journey 的仓内计划安排。

## 相关链接

- [devtree-journey 项目页](/projects/devtree-journey)
- [学习地图 · 嵌入式 Linux 实践](/roadmap/03-linux/)
- [路线与进行中](/todo/)
- [GitHub 仓库][repo]

[repo]: https://github.com/Awesome-Embedded-Learning-Studio/devtree-journey
[baseline]: https://github.com/Awesome-Embedded-Learning-Studio/devtree-journey/commit/0ad991c9eede8fb1a125d0d16e081c6ce96bde86
[course]: https://github.com/Awesome-Embedded-Learning-Studio/devtree-journey/blob/0ad991c9eede8fb1a125d0d16e081c6ce96bde86/documents/index.md#L31-L35
[qemu-runtime]: https://github.com/Awesome-Embedded-Learning-Studio/devtree-journey/blob/0ad991c9eede8fb1a125d0d16e081c6ce96bde86/documents/vol3-consumers/12-qemu-boot-and-runtime-tree.md#L234-L236
[grad-lab]: https://github.com/Awesome-Embedded-Learning-Studio/devtree-journey/blob/0ad991c9eede8fb1a125d0d16e081c6ce96bde86/exercises/lab/13-grad-faults/README.md#L61-L70
[edtc-build]: https://github.com/Awesome-Embedded-Learning-Studio/devtree-journey/blob/0ad991c9eede8fb1a125d0d16e081c6ce96bde86/edtc/CMakeLists.txt#L22-L31
[edtc-roadmap]: https://github.com/Awesome-Embedded-Learning-Studio/devtree-journey/blob/0ad991c9eede8fb1a125d0d16e081c6ce96bde86/documents/vol4-toy-compiler/11-touchstone-and-roadmap.md#L245-L253
