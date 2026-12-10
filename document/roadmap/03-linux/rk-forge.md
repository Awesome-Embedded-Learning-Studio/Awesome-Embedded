---
title: "rk-forge · Rockchip 平台"
---

# rk-forge · Rockchip 平台

有 Rockchip 开发板，可以直接从 rk-forge 开始。它与 imx-forge 是并列入口。基础在 rk-forge 仓内学，后面的构建、烧录和实验按手头的板卡走。第二年的范围和已核对的进展见 [rk-forge 规划](/plans/rk-forge)。

## 共同入门

1. **准备开发环境。** 从仓里的[开发环境课纲][host]开始，练基本 Linux 操作和串口，认出 ARM32 与 AArch64 工具链和构建产物。已经会的部分可以跳过。
2. **认出板卡和启动过程。** 核对板卡型号及版本，读一份启动日志，分辨芯片固化程序、Rockchip 提供的早期启动固件 `rkbin`、U-Boot 和 Linux 各做了什么。
3. **找到第一次实践的入口。** 能按手头的板找到相配的镜像、配置和启动记录，就选下面一条路线。第一次构建、烧录和故障恢复按各板文档做，不要求先跑另一块板。

## 按板选一条路线

### RK3506B：工业 Linux、存储和恢复

跟着 [AES-RK3506B 路线][rk3506b]里的现有启动、Buildroot 和 OpenWrt 教程，从能启动系统学到能检查并恢复它。重点是 SPI-NAND 闪存、UBI/UBIFS 存储和板上的工业接口。用已有课程继续整理，不另起一套入门。其他 RK3506 板即使芯片相近，也需要核对设备树和实际启动介质。

### RK3568：Linux 驱动与 Android 应用

[Linux 驱动路线][rk3568]从选一个有开发板记录的外设开始。读者要能把设备树、驱动和用户程序接起来，再看日志判断问题在哪一层。时钟、中断、DMA（设备直接读写内存）和显示等主题随项目选用。

Android 是同一块板上的另一条应用入门。用 Android Studio 编写一个小应用，在模拟器中验证基本行为。确认有适配这块板的厂商镜像后，再用 ADB（Android 调试工具）安装运行，并用 `logcat` 看日志。不要求先完成 Linux 驱动课，也不要求编译 Android 系统或移植硬件抽象层（HAL）。

### RK3588：端侧 AI 和媒体加速

从 [RK3588 路线][rk3588]的板级环境和已有验证出发，选端侧推理或媒体项目。读者实际把数据交给加速器，检查输出并记录性能。模型原理与应用方法可以查 [eai](/plans/eai)，硬件部署、运行时和实际验证留在 rk-forge。未验证的外设或加速能力按项目条件推进。

## 复做时按板核对

三块板共享阅读、构建和排错方法。32 位和 64 位的工具链及二进制要分开，不同板的引导固件、设备树、镜像和验证记录也各自维护。可参考厂商 SDK 找硬件资料，引用时注明适用的板卡和版本。

无板读者可以跟仓内已有的 [QEMU 实验][sim]。模拟结果用来说明它实际验证过的软件行为，不能直接用于证明开发板外设或加速器性能。Android 应用在模拟器里的结果也和开发板部署分开记录。

教程沿共同入门和各板路线分批整理。新版某一段能独立跟做后再换入口，具体章节和实施顺序由 rk-forge 自己定。

## 链接

- [项目目录 · rk-forge](/projects/rk-forge)
- [rk-forge 仓库][repo]
- [仓内三板课纲][boards]

[repo]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge
[boards]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/tree/main/document/planning
[host]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/blob/main/document/tutorial/host/00_roadmap.md
[rk3506b]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/tree/main/document/planning/rk3506b
[rk3568]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/tree/main/document/planning/rk3568
[rk3588]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/tree/main/document/planning/rk3588
[sim]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/blob/main/sim/README.md
