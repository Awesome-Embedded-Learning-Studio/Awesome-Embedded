---
title: "嵌入式 Linux 实践"
---

# 嵌入式 Linux 实践

在这一方向里，我们把工具、C/C++ 和 Linux 基本功带上真实 ARM 板，构建并启动 U-Boot、内核和 rootfs，修改设备树与驱动，部署用户空间程序，最后留下可复查的板端证据。

## 怎样选择平台

```mermaid
flowchart TD
    accTitle: 嵌入式 Linux 学习路径
    accDescr: 按手头的开发板从 imx-forge 或 rk-forge 独立入门，rk-forge 在仓内分板学习。
    START["按手头的开发板或学习目标选入口"] --> IMX["imx-forge · i.MX6ULL<br/>从基本操作到完整工程"]
    START --> RK["rk-forge · Rockchip<br/>仓内共同入门"]
    RK --> RK32["RK3506B<br/>存储与工业接口"]
    RK --> RK64["RK3568<br/>Linux 驱动与 Android 应用"]
    RK --> RK8["RK3588<br/>端侧 AI 与媒体加速"]
```

图在窄屏可以左右滑动，点右下角的按钮放大。

- 有 i.MX6ULL，可以直接从 [imx-forge](/roadmap/03-linux/imx-forge) 入门。它带读者从试跑系统走到驱动、用户态应用和镜像交付。
- 有 Rockchip 开发板，可以直接从 [rk-forge](/roadmap/03-linux/rk-forge) 入门。共同基础在本仓学，再按手头的板选项目。不要求先学 imx-forge，也不要求依次购买全部开发板。各板的构建产物和实测记录分别核对。

## 没有开发板时从哪里开始

- 选 [imx-forge](/roadmap/03-linux/imx-forge)，用 QEMU 模拟 i.MX6UL EVK，跟做内核直启并检查登录提示符。直启会绕过 U-Boot，引导过程另看板上日志。
- 选 [rk-forge 的 QEMU 实验][rk-sim]，跟做部分 RK3568、RK3588 实验。学 Android 应用时，你也可以在 Android Studio 的模拟器里验证应用行为。

模拟器的记录和板上记录分开看。启动介质、实际外设和硬件性能需要用对应开发板验证。

## 系统知识与平台实践允许交叉

[PenguinLab](/projects/penguin-lab) 以 Linux 为例讲操作系统基础，也有内核和驱动专题。已有的 QEMU 实验不用开发板。你可以独立学习，也可以在板级实践中遇到内存、中断或驱动问题时，回来查对应的机制。

[devtree-journey](/projects/devtree-journey) 用实验讲 Linux 与 U-Boot 怎样读取设备树，也就是软件用来识别硬件的描述。没有板子，可以练习编译设备树，在 QEMU 启动 Linux 后检查它实际加载的内容。设备缺失的完整排错实训和自写编译器仍在[规划](/plans/devtree-journey)中。

想读引导源码时，可以查 [bootflint 的 U-Boot 源码册][uboot-book]，对照 U-Boot 怎样把内核和设备树交给 Linux。现成 U-Boot 的 ARM64 QEMU 对照实验仍在规划中。上 Linux 平台课时，你可以直接用现有的引导程序。

imx-forge 和 rk-forge 会在具体板卡的教程里解释用到的机制。QEMU 可以用来观察内核行为，实际板卡的启动链、厂商补丁、设备树和电气行为仍要对照开发板的资料与验证记录。

## 工程项目与基建

| 仓库 | 职责 | 与平台 forge 的关系 |
|---|---|---|
| [CFBox](/projects/cfbox) | Linux userspace 高阶工程 | 已通过 imx-forge 在真板上作为 PID 1 验证 |
| [buildmeter](/projects/buildmeter) | 长时间构建的进度与可观测性基建 | 被 imx-forge 和 rk-forge 以固定版本消费，不是学习节点 |
| [lightroot](/projects/lightroot) | typed IR、依赖和 rootfs 的构建系统实验 | 最小 QEMU/真板 rootfs 闭环完成前，不宣称替代 Buildroot |

我们的产品项目会拿这些平台做部署和验收，但我们不会把它们说成嵌入式 Linux 课程的统一终点。

## 验收证据

复做实验时，可以用记录里的源码版本、工具链和配置重跑构建，再用串口或测试日志核对结果。涉及镜像与开发板时，还要核对镜像校验值、板型和已知限制。换板后原有记录只作参考。

[uboot-book]: https://github.com/Awesome-Embedded-Learning-Studio/bootflint/blob/f93968417d5340351c64460f9a6571eef2b641ff/document/tutorials/vol4-uboot/index.md
[rk-sim]: https://github.com/Awesome-Embedded-Learning-Studio/rk-forge/blob/7b84a66/sim/README.md#L28-L43
