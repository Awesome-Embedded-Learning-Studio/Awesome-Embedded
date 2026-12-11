---
title: "Tutorial_AwesomeQt 规划"
---

# Tutorial_AwesomeQt 规划

## 第二年目标

第二年，读者能沿 AwesomeQt 新版教程搭好 Qt 6 开发环境，跟做一个 Qt Widgets 桌面项目，再用学到的布局、信号槽和事件处理，独立做出一个满足自己需求、能从源码构建运行的 GUI 程序。

## 新版教程现在有什么

读者打开[在线教程首页](https://awesome-embedded-learning-studio.github.io/Tutorial_AwesomeQt/)，就能看到新版的两个入口：144 篇入门教程和 77 篇 Qt 源码分析。两个篇数也见[公开 `main` 的教程首页源码（`19a640e`）](https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeQt/blob/19a640e15774d135332cb2359af99c0091c49116/tutorial/index.md)。新版入门把原来的入门和进阶合在一起。读者可以在同一篇里学用法，再到篇末的进阶段看内部机制和工程实践。

我们已将旧版入门、进阶、专家教程和实例文档归档。我们不再维护旧版。读者仍能从在线站的旧版教程入口查阅，也可以在仓库的 `src/` 目录找到配套示例工程和实例库代码。

我们还在[规划做项目和控件的 journey 路线](https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeQt/issues/35)。读者以后可按 UI（用户界面）和嵌入式两个方向选项目。

## 从跟做桌面项目到独立做应用

我们会选一条从环境搭建到桌面项目的学习路径。读者可以按教程搭好 Qt 6 环境，再跟着首个示例练习 Qt Widgets 的布局、信号槽和事件处理。示例要让读者看到如何根据需求设计界面和交互，并把学到的做法用到自己的程序里。

我们优先给选定的桌面路线补教学图和交互演示。读者可以用教学图对照窗口大小和控件位置的变化。点击演示里的控件时，读者可以观察程序怎样响应事件和触发槽函数。

我们要提供读者能取得的指定版本源码，并在教程里写明 Qt、编译器和构建工具的版本。读者应能查到在哪个目录执行构建和运行步骤，以及运行和操作后应看到什么结果。另一位读者要能按记录从源码重建示例并运行它，再用教程写明的预期结果核对操作表现。读者自己做的程序也应附上可取得的源码版本和构建运行说明，让别人能重建它并核对程序是否满足写明的需求。

## 选读与后续路线

读者可以按需查阅 Qt 源码分析。读者跟做或独立完成桌面项目都不需要读完源码分析。我们也不把嵌入式教程列为桌面路线的前置条件。

等读者能按文档重建 [lightroot 的 Linux 镜像](/plans/lightroot)并在 QEMU 模拟器里启动它，我们再做嵌入式教程。没有开发板的读者也可以在 QEMU 里动手。后续读者可用交叉编译工具链为目标系统构建程序，也可在教程里了解 sysroot（交叉编译时用到的目标系统头文件和库）。我们如需编写板级示例，只在 i.MX6ULL、RK3568 和 RK3588 的范围内选用开发板。读者要用对应的开发板验证板级示例。

## 相关链接

- [Tutorial_AwesomeQt 项目页](/projects/tutorial-awesome-qt)
- [Tutorial_AwesomeQt 源码仓库](https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeQt)
