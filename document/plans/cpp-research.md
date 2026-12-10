---
title: "C++ 专题研究规划"
---

# C++ 专题研究规划

我们会把 [Tutorial_cpp_SimpleIniParser 项目][ini-project]和 [anatomy_memory 项目][memory-project]作为两个现有的公开仓库继续维护，逐步积累专题研究笔记。现有代码和配套视频保留为示例。每次围绕一个具体问题补充笔记，让读者能查到依据，有需要时也能自己跑实验核对。

## 配置文件格式与实现选择

我们从 INI 入手。INI 是一种用节和键值对组织内容的文本配置格式。读者可以用现有的解析器和视频看看代码如何把文件读成配置项。研究笔记可以选一个具体问题，比如同一个节里出现重复键时，不同实现会保留哪个值、是否报错，以及这些选择会怎样影响读取配置的程序。比较时注明各自的实现和版本，不把某个解析器的行为写成 INI 格式的通用规则。

## 内存管理：从分配器和内存池开始

我们从分配器和内存池入手。分配器负责分配和回收内存，内存池示例可以用来观察已分配的内存怎样回收再用。读者可以沿着现有代码和视频，追踪一个内存块从哪里分配、释放后交还给谁。先核对分配与回收的行为是否正确。若要比较性能，我们会说明测试平台、分配与释放的方式，以及结果只适用于哪些条件，不据此宣称内存池普遍比 `malloc` 快。

## 研究笔记和小实验怎么写

我们在笔记中把论文、上游资料和论坛讨论分开标注。引论文时注明研究问题和实验条件。引上游文档或源码时，分别说明文档承诺的行为和指定版本源码里看到的行为。论坛讨论可以提供案例或待查的问题，其中的说法还需要查资料或用实验核对。

如果一个小程序能帮助读者核对行为，我们就附上可运行的实验，写明代码版本、运行环境、命令和输入。读者可以用预期输出核对是否跑对。预期输出不算实测；本仓实际运行的结果、外部作者报告的观察和尚未验证的推断分别记录。只靠查阅资料就能讲清的问题，可以只写笔记。

## 计划范围

两个仓库按问题逐步补充笔记和示例，不设年度必交项，也不承诺实现完整的解析器或分配器。`ini-check`（INI 文件检查工具）、让另一个项目实际使用解析器，以及完整的基准测试都可按研究需要选做，不列为年度必交项。

[aex 项目][aex-project]可以独立选用已完成的示例，两个专题仓库的推进不依赖 aex 接入，本规划也不为 aex 安排额外工作。

## 相关链接

- [Tutorial_cpp_SimpleIniParser 源码仓库][ini-repo]
- [anatomy_memory 源码仓库][memory-repo]

[ini-project]: /projects/tutorial-cpp-simple-ini-parser
[memory-project]: /projects/anatomy-memory
[aex-project]: /projects/aex
[ini-repo]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_cpp_SimpleIniParser
[memory-repo]: https://github.com/Awesome-Embedded-Learning-Studio/anatomy_memory
