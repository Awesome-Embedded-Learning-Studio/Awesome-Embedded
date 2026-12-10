---
title: "rk-forge 规划"
---

# rk-forge 规划

[**rk-forge**][repo] 是 AELS 面向 Rockchip 开发板的教学和工程仓，与 imx-forge 并列。读者可以从本仓的共同入门开始，再选手头的一块板做项目。不要求学完 imx-forge，也不要求从 RK3506B 一路换板。

## 第二年方向

整理 rk-forge 自己的共同入门，按板卡给出各自能跟做的路线。RK3506B 维护已有的工业 Linux 实践，RK3568 承接较完整的 Linux 驱动工程和浅层 Android 应用，RK3588 聚焦端侧 AI 与媒体加速。具体发布组合、首发项目和各板验收由仓内计划确定。

## 共同入门

沿用仓内的[开发环境课纲][host]。基本 Linux 操作、工具链和串口在 rk-forge 讲到够用。让读者认出 Rockchip 启动固件 `rkbin`、U-Boot、Linux 内核和用户系统分别做什么，再辨认 32 位与 64 位产物。已经掌握的内容可以跳过。

学完能认出自己用的板和版本，找到相配的镜像与配置，并读懂一次启动记录，就可以分板。具体构建、烧录和恢复步骤跟着各板走。主线 Linux 和厂商 Android 镜像需要各自的配置和验证，不能拿一套系统启动的记录证明另一套也可用。

## 按板实践

以下进展以[公开主分支 `7b84a66`][baseline] 中的课程和验证记录为准。

### RK3506B：工业 Linux、存储和恢复

沿用 [AES-RK3506B 已有路线][rk3506b]。已经有启动、SD 卡、Buildroot 和 OpenWrt 的教程与开发板记录。后续逐批理顺启动、闪存存储和工业接口的顺序，优先补如何从启动失败恢复、怎样验证存储可靠性。不用为了共同入门再复制一门 RK3506B 课程。其他 RK3506 板即使芯片相近，也要单独确认设备树、存储和启动方式。

### RK3568：Linux 驱动工程和 Android 应用入门

Linux 路线已有[开发板启动和部分外设记录][rk3568]，显示相关改动还未全部进入[公开补丁序列][rk3568-patches]。课程可以从一个已有外设开始，把板级配置、驱动和用户态验证讲完整。每次验证记清用的是哪块板、哪个版本和哪些改动。

Android 路线做到编写、安装、运行和调试一个小应用。可以先在 Android 模拟器开发，再选适配 ATK-DLRK3568 的厂商镜像在板上验证。用 ADB（Android 调试工具）安装，用 `logcat` 查看日志。[正点原子的资料页][android-vendor]有 Android 演示，[仓内 SDK 笔记][android-notes]已核过 Android 13 的产品配置，当时没有构建或复测。具体镜像仍须确认，不把整套 Android 系统编译、硬件抽象层（HAL）移植或系统定制列为这条课的交付。学应用不要求先完成 Linux 驱动课。

### RK3588：端侧 AI 和媒体加速

沿[已有 RK3588 路线][rk3588]推进。旧版自研 NPU 运行时有开发板推理记录，重构后的运行时还待[开发板复验][npu-check]。媒体也已有部分并发验证。后续从现有能力中选实际应用，讲清输入怎么交给加速器、结果怎样回到应用、如何留运行记录。芯片上的部署和验证留在 rk-forge，模型原理与应用方法可以和 [eai](/plans/eai) 互相引用。

没有开发板的读者可从仓内的 [QEMU 实验][sim]进入部分 RK3568、RK3588 路线。模拟器能验证的启动和软件行为单独记，外设、NPU 运算和性能仍需要各板实验。

## 分批重构教程

rk-forge 按学习路线分批整理共同入门和各板课程，清掉重复、过时或打断顺序的内容。每批从读者能找到入口开始验证，写清前置、所用版本、步骤和预期结果。新版能独立跟做后再换入口，具体章节、迁移和发布由 rk-forge 自己安排。

## 范围

三块板共享方法，不混用引导固件、设备树、镜像和验证结果。继续以主线 Linux 为主，逐板注明早期启动对厂商固件的依赖。本年不要求让所有板支持同样的功能，不把全开源启动、Android 系统移植或更换开发板列为共同前置。

## 相关链接

- [项目目录 · rk-forge](/projects/rk-forge)
- [学习地图 · rk-forge](/roadmap/03-linux/rk-forge)
- [仓内三板课纲][boards]
- [在线文档站][site]
- [路线与进行中](/todo/)

[repo]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge
[site]: https://awesome-embedded-learning-studio.github.io/rk-forge/
[baseline]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/commit/7b84a663316654bd995b81d142baafabdbd71b9e
[boards]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/tree/main/document/planning
[host]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/blob/7b84a66/document/tutorial/host/00_roadmap.md
[rk3506b]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/blob/7b84a66/document/planning/rk3506b/index.md
[rk3568]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/blob/7b84a66/document/planning/rk3568/index.md
[rk3568-patches]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/blob/7b84a66/boards/rk3568-atk/patches/linux/series
[android-vendor]: https://www.openedv.com/docs/build/html/boards/arm-linux/RK3568Linux.html#id2
[android-notes]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/blob/7b84a66/document/notes/37-2026-07-23-rk3568-android-sdk-build-flow.md
[rk3588]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/blob/7b84a66/document/planning/rk3588/index.md
[npu-check]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/blob/7b84a66/document/notes/rknn/017-2026-11-08-%E8%87%AA%E7%A0%94%E8%BF%90%E8%A1%8C%E6%97%B6%E6%B5%8B%E8%AF%95%E4%BD%93%E7%B3%BB%E7%99%BB%E8%AE%B0.md#L75-L81
[sim]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/blob/7b84a66/sim/README.md#L28-L43
