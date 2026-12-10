---
title: "Cinux"
---

# Cinux

## 简介

用 C++23 建设的实验操作系统，从引导扇区写到了用户态桌面。主仓保留这些历史实现，正式交付转向独立内核。引导器、根文件系统与桌面由其他仓配合交付，见 [Cinux 联合规划](/plans/cinux)。

已有 Host / QEMU 测试、版本发布与可运行系统能力；系统调用、文件系统等能力清单以仓库 README 与发布说明为准。

## 前置知识

- C++ 基础，按所读版本准备支持相应标准的编译器
- 操作系统原理（进程 / 内存 / 文件系统 / 中断）
- x86_64 汇编与体系结构基础
- QEMU 与 CMake 构建工具链

## 与 AELS 的关系

属于产品线「系统产品」分组，是[学习地图](/roadmap/)第四支柱的产品侧：稳定能力交给 [Cinux-Book](/projects/cinux-book) 教学重放。与 [CFBox](/projects/cfbox)（Unix 工具 + userspace）、[PenguinLab](/projects/penguin-lab)（内核 / 调试实验）互为补充——本仓是「造一个操作系统」，后两者是「在操作系统之上写系统软件」。

## 链接

- [GitHub 仓库](https://github.com/Awesome-Embedded-Learning-Studio/Cinux)
- [Cinux-Book（教学版）](/projects/cinux-book)
