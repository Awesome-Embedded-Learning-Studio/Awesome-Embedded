---
title: "imx-forge 规划"
---

# imx-forge 规划

[**imx-forge**][repo] 是 AELS 面向 i.MX6ULL 的嵌入式 Linux 工程工坊。以正点原子阿尔法开发板为主要平台，带读者从已有的 Linux 系统出发，学习构建、启动和调试，再把驱动、用户态应用和系统镜像做成一个能交给别人使用的项目。引导、内核和设备树都在读者实际用到它们的地方展开。

## 第二年目标

到 2027 年 12 月 8 日，imx-forge 交付一套可从源码复建的 i.MX6ULL 嵌入式 Linux 系统和一组可独立跟做、也能装入同一份镜像的工程项目。读者能按同版教程构建并启动系统，选一个项目完成改动，重建镜像并复验。教程分别写明 i.MX6ULL 开发板和 QEMU 各自验证了什么，并附可复做的步骤和运行记录。

## 当前进展

仓库内容以公开主分支的[提交 `6bddf1a`][baseline]为准。发布记录核对于 2026 年 12 月 9 日。

- [v1.0.0][stable] 是已发布的系统版本，有 SD 卡和 eMMC 启动记录。后续源码标签到了 `v1.0.4`，这些标签早于当前的 Buildroot 和 QEMU 路线。仓内已把 [v1.1.0][roadmap] 列为待发版本，新项目以实际发布并验证的版本为准。
- 主分支采用上游 U-Boot v2026.10、主线 Linux 7.2.9 和 Buildroot。Buildroot 负责生成根文件系统，也就是 Linux 启动后看到的程序、配置和目录。[Full Build][ci] 在该提交上把 QEMU 直启验证到了登录提示符，并上传了串口日志。这个结果不覆盖开发板上的 U-Boot 启动，也不代表完整外设测试已接入持续集成。
- [`light-meter`][light-meter] 已有从光照驱动到 Qt 应用的示例和部署教程。Buildroot 的[自定义包入口][packages]仍是占位，仓内的[项目清单][todo]把应用入镜像和开机启动列为待办。

## 第二年的建设方向

### 发布可复建的基础系统

维护现有构建和启动路线，发布一份带源码标签、工具链、配置和同版教程的系统。用当次构建的串口记录说明 U-Boot、Linux 内核和第一个用户进程分别何时启动。快速入门的命令、预期输出和版本说明要能对上，旧版日志注明适用的版本。保留历史版本记录，具体发布版本号按仓内发布流程确认。

### 让项目可以单练，也可以装进同一份镜像

用 Buildroot 把选定的项目做成可选软件包。每个项目都有自己的教程和验证方式，读者可以单独构建或运行它，也可以按同一份系统配置把多个项目装进镜像。需要开机启动的应用，要从镜像启动过程验证它确实起来了，不只检查文件是否存在。

首批项目选能一起使用的功能。例如沿用 `light-meter` 的光照采样，再接已有的 PWM 背光，让读者能比较手动调光和按环境光自动调光。这个例子用到的设备树、驱动接口和应用规则都可以单练，最后再合到一起。首发应用名单和具体实验改动留给仓内执行计划。

### 让读者做完一次修改和复验

主线从启动原版系统开始，读者从项目集中选一个，改一项配置或加一个应用，再重建镜像并对比结果。优先为这条主线整理版本、命令和排错入口。现有 QEMU 开机检查继续保留，先为所选项目补能自动重跑的应用行为检查。实物上的启动介质、外设、显示和触摸各用实际开发板记录，模拟器不替代这些验证。

工具问题可查 [EmbedBox](/projects/embedbox)。看引导程序怎样交出控制权可对照 [bootflint](https://github.com/Awesome-Embedded-Learning-Studio/bootflint)，内核机制和设备树配置分别接 [PenguinLab](/projects/penguin-lab) 与 [devtree-journey](/projects/devtree-journey)。读者在项目用到这些知识时再去补，无须先读完整仓库。

## 与 CFDesktop 的联合目标

[CFDesktop](/projects/cfdesktop) 做跨平台的迷你桌面，imx-forge 提供 i.MX6ULL 上的系统、驱动、应用安装和开机启动。目标是有一份可选的桌面版镜像：开机能进首页，能打开项目页面，操作后能在板上看到驱动和应用的实际效果。显示后端和应用加载方式以 CFDesktop 重构后的方案为准。

基础系统和项目集合可以独立构建、运行和验证，不等桌面重构。桌面版单独验收。等 CFDesktop 新版在 i.MX6ULL 上跑通后，再确认是否把它列入本年必验。只交付基础系统和项目，也要如实标明桌面版是否就绪。

## 计划范围

本年集中在 i.MX6ULL 和无板路线，不要求跑完其他 forge 的平台，也不合并仓库。课程优先改影响读者复做的内容，不重写全站，不在这里重讲通用 Linux、内核和 Qt。根文件系统继续用 Buildroot，不另造一套。imx-forge 的启动记录仍可给 Cinux 做对照，两条路线各自验收。具体章节、应用包和构建改动由 imx-forge 的[仓内待办][todo]维护。

## 相关链接

- [imx-forge 项目页](/projects/imx-forge)
- [学习地图 · imx-forge](/roadmap/03-linux/imx-forge)
- [在线文档站][site]
- [路线与进行中](/todo/)

[repo]: https://github.com/Awesome-Embedded-Learning-Studio/imx-forge
[site]: https://awesome-embedded-learning-studio.github.io/imx-forge/
[baseline]: https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/commit/6bddf1a17ecc8c6be542fdc0f61a1cc8274d90bd
[stable]: https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/releases/tag/v1.0.0
[roadmap]: https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/blob/6bddf1a/document/todo/roadmap.md#L22-L28
[ci]: https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/actions/runs/46277829666
[light-meter]: https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/blob/6bddf1a/document/tutorial/project/light-meter/index.md
[packages]: https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/blob/6bddf1a/rootfs/buildroot/Config.in
[todo]: https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/blob/main/document/todo/todo.md
