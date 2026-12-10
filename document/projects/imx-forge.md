---
title: "imx-forge"
---

# imx-forge

> 完整课程路线见 [学习地图 · imx-forge](/roadmap/03-linux/imx-forge)。

## 简介

面向 NXP i.MX6ULL 的嵌入式 Linux 入门主线和工程工坊。读者从 Linux 常识和试跑现有系统开始，学习用 U-Boot 引导 Linux、构建内核与根文件系统，再做驱动和用户态应用。项目可以独立跟做，也能装入同一份镜像。[imx-forge 规划](/plans/imx-forge)列了学习顺序和年底验收。

v1.0.0 已在正点原子阿尔法开发板完成 SD 卡与 eMMC 启动验证。里边的历史构建环境与现在的主分支不同，跟做时用所选版本的教程和工具链。

## 路线重点

- Docker 一键环境，WSL2 原生支持
- 主线内核单轨构建，保留厂商 BSP 与主线的迁移对比教学
- 驱动教程覆盖 GPIO、I2C、SPI、Input 等常见外设
- 完整 CI 流水线与真板（SD / eMMC 启动）验证

## 前置知识

- C 语言编程基础
- Linux 基本命令操作
- 对嵌入式硬件有基本了解

## 与 AELS 的关系

imx-forge 是[嵌入式 Linux 实践](/roadmap/03-linux/)的 i.MX6ULL 入口，与面向 Rockchip 的 [rk-forge](/projects/rk-forge) 并列。imx-forge 的构建流程消费固定版本的 [buildmeter](/projects/buildmeter)，也为 [CFBox](/projects/cfbox) 提供开发板验收环境。

## 链接

- [GitHub 仓库](https://github.com/Awesome-Embedded-Learning-Studio/imx-forge)
- [在线文档站](https://awesome-embedded-learning-studio.github.io/imx-forge/)