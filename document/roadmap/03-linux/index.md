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

## 系统知识与平台实践允许交叉

[PenguinLab](/projects/penguin-lab) 以 Linux 为例讲操作系统基础，也有内核和驱动专题。已有的 QEMU 实验不用开发板。你可以独立学习，也可以在板级实践中遇到内存、中断或驱动问题时，回来查对应的机制。

[devtree-journey](/projects/devtree-journey) 用讲义和可跟做的实验讲 Linux 与 U-Boot 的设备树。你可以在进入平台前拿它练手，也可以等改设备树遇到问题时回来查。[第二年规划](/plans/devtree-journey)写明无板排错路线和自己编译设备树的工程训练。

imx-forge 和 rk-forge 会在具体板卡的教程里解释用到的机制。QEMU 可以用来观察内核行为，实际板卡的启动链、厂商补丁、设备树和电气行为仍要对照开发板的资料与验证记录。

## 工程项目与基建

| 仓库 | 职责 | 与平台 forge 的关系 |
|---|---|---|
| [CFBox](/projects/cfbox) | Linux userspace 高阶工程 | 已通过 imx-forge 在真板上作为 PID 1 验证 |
| [buildmeter](/projects/buildmeter) | 长时间构建的进度与可观测性基建 | 被 imx-forge 和 rk-forge 以固定版本消费，不是学习节点 |
| [lightroot](/projects/lightroot) | typed IR、依赖和 rootfs 的构建系统实验 | 最小 QEMU/真板 rootfs 闭环完成前，不宣称替代 Buildroot |

我们的产品项目会拿这些平台做部署和验收，但我们不会把它们说成嵌入式 Linux 课程的统一终点。

## 验收证据

我们希望平台仓库尽量留下可以复查的交付证据：源码版本、工具链和配置、构建命令、产物 hash、串口或测试日志、目标板信息、已知限制和迁移说明。QEMU 能把学习门槛降下来，但启动介质、外设、电气和平台兼容，最后还是要靠真板验证。
