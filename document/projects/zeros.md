---
title: "ZerOS"
---

## 简介

ZerOS 是 AELS 自主维护的 C++23 裸机实时操作系统（RTOS），以 MIT 许可发布。读者可以跟着源码理解任务怎样切换、定时器怎样唤醒任务，以及中断怎样把后续工作交给普通任务。

当前以 Cortex-M3 为基线，仓库列出了桌面单元测试、Renode、QEMU 和 Cortex-M3 开发板的验证入口。下一步计划移植到一块 Cortex-M4 开发板，并在 Linux 和原生 Windows 上提供无需开发板的任务实验。电脑上的实验用来验证事件顺序，不代表开发板上的实时表现。

## 与 AELS 的关系

ZerOS 属于教学线的「系统与硬件基础」。[RTOSHub](/projects/rtoshub) 讲怎样使用实时操作系统，[Tutorial_AwesomeModernCPP](/projects/tutorial-awesome-modern-cpp) 的连载用 ZerOS 带读者实现内核。可以从感兴趣的问题直接进入，无需先学完 RTOSHub。

## 链接

- [ZerOS 规划](/plans/zeros)
- [GitHub 仓库](https://github.com/Awesome-Embedded-Learning-Studio/ZerOS)
