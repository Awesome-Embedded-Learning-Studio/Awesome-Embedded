---
title: "imx-forge · i.MX6ULL"
---

# imx-forge · i.MX6ULL

> 仓库定位与验证入口见 [项目目录 · imx-forge](/projects/imx-forge)。

## 定位

imx-forge 是 AELS 的嵌入式 Linux 入门主线和工程工坊。i.MX6ULL 是单核 Cortex-A7，适合第一次完整练习从系统启动到驱动和应用。这里列读者的入口，细节留在仓库自己的教程里。

## 学习入口

你可以用已验证的版本试跑系统，读串口日志直到看到登录提示符。手里有板时，可以用 U-Boot（引导程序）装载内核与设备树，分辨引导、内核和第一个用户进程的日志。没有板时，可以用 QEMU 直启内核。主分支有[直启到登录提示符的记录][qemu-record]。直启没有运行 U-Boot，需要对照板上日志才能看到引导过程。

接着构建内核，用 Buildroot 生成根文件系统（Linux 启动后要用的程序、配置和目录），再从设备树和驱动接到用户态的监测、控制或诊断应用。想了解图形应用怎样取得输入、显示窗口，可以用 X11 和 Wayland 对照应用与显示系统的分工，不用把它们部署到板上。

项目练习的目标是选一个能独立跟做的项目，改一项配置或应用行为，再重建镜像，对照改动前后的结果。现有的[光照计示例][light-meter]可以用来学驱动、Qt 应用和部署。用 Buildroot 把多个项目装进同一份镜像还在建设，选实验前可查[当前进展][plan]和[仓内待办][todo]。

开发环境可以选 Docker，Windows 可用 WSL2。当前构建路线维护上游版本。掌握启动流程后，可以对照 NXP 的历史 U-Boot 与 Linux 源码，看看厂商版本把板级支持写在哪里。想比较 Linux 和自研内核的启动过程，可以用同一块开发板上的 Linux 启动记录对照 [Cinux 的 i.MX6ULL 路线](/roadmap/04-specialty/#开发板上的-cinux)。

## 链接

- [imx-forge 文档站](https://awesome-embedded-learning-studio.github.io/imx-forge/)
- [issue #47 路线追踪](https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/issues/47)
- [Discussion：长期规划与社区需求](https://github.com/orgs/Awesome-Embedded-Learning-Studio/discussions/1)

[qemu-record]: https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/actions/runs/46277829666
[light-meter]: https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/blob/6bddf1a/document/tutorial/project/light-meter/index.md
[plan]: /plans/imx-forge#当前进展
[todo]: https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/blob/main/document/todo/todo.md
