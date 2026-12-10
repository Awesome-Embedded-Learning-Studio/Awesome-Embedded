---
title: "imx-forge · i.MX6ULL"
---

# imx-forge · i.MX6ULL

> 仓库定位与验证入口见 [项目目录 · imx-forge](/projects/imx-forge)。

## 定位

imx-forge 是 AELS 的嵌入式 Linux 入门主线和工程工坊。i.MX6ULL 是单核 Cortex-A7，适合第一次完整练习从系统启动到驱动和应用。这里列读者的入口，细节留在仓库自己的教程里。

## 学习入口

先补基本 Linux 操作，再用已验证的版本试跑。读出串口日志后，再用 U-Boot（引导程序）装载内核与设备树，分辨引导、内核和第一个用户进程的日志。无板时用 QEMU 直启内核，U-Boot 的过程对照 i.MX6ULL 开发板上的记录。

后面的主线讲怎样构建内核、用 Buildroot 准备根文件系统，再从设备树和驱动接到用户态的监测、控制或诊断应用。每个项目可以单练，最后能装进同一份系统镜像。学习顺序和年底验收见 [imx-forge 规划](/plans/imx-forge)，具体章目和进度看[仓内待办](https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/blob/main/document/todo/todo.md)。

开发环境可以选 Docker，Windows 可用 WSL2。厂商内核与主线内核的迁移材料继续保留作对照，当前构建路线维护上游主线。

## 链接

- [imx-forge 文档站](https://awesome-embedded-learning-studio.github.io/imx-forge/)
- [issue #47 路线追踪](https://github.com/Awesome-Embedded-Learning-Studio/imx-forge/issues/47)
- [Discussion：长期规划与社区需求](https://github.com/orgs/Awesome-Embedded-Learning-Studio/discussions/1)
