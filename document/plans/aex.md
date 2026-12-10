---
title: "aex 规划"
---

# aex 规划

## 第二年目标

跑通 AELS 的 C++ 视频站和共享基础库分发，再按各仓的真实需求持续建设。

[aex 项目][project]维护 Awesome-Embedded-Learning-Studio（AELS）的共享 C++ 基础库，也负责《现代 C++ 工程实践》的视频和配套项目。本年度优先做 C++，其他主题的视频留在各自的仓库。

## 当前进展

以下现状以 aex 公开主分支的提交 `e939966c` 为准。[仓库 README][readme]已给出 B 站《现代 C++ 工程实践》合集入口，视频部分仍标为建设中。[配套文档首页][docs]已列出视频总表和系列教程入口。

[构建配置][build]中的项目版本是 `0.2.0`，要求 C++23 和 CMake 3.28 或更新版本。库通过 CMake 目标向使用方提供头文件和编译要求。README 列出了两种接入方式：把源码作为子目录纳入自己的构建，或者安装后用 `find_package` 找到库。

## 跑通视频与基础库分发

**视频站。** 我们会整理 C++ 视频的站内入口，让读者从视频找到对应的源码版本和运行说明。发布配套项目时，写清需要的工具、输入和预期结果，让读者能在自己的环境里构建、运行，再核对结果。

**基础库。** 我们会以现有 CMake 配置为起点，补齐按版本获取库和接入的说明。用独立的最小示例核对安装后的 `find_package` 用法，以及把源码作为子目录接入的用法。这样可以验证分发路径，不用等其他仓库迁移。

## 后续怎么选题

我们从各仓的实际工程需求里选题。适合讲解工程做法的，可以整理成可复现的视频项目。适合在别处复用的，可以做成基础库组件。有些需求适合两种交付，有些只需要其中一种。不预定必须做的题目或视频数量，也不指定哪个仓库必须接入。各仓按需采用，不要求统一迁移。

系统学习 C++ 语言仍以 [Tutorial_AwesomeModernCPP 语言主课][language]为主。想练工程做法的读者可以选看 aex 的项目。[配置文件与内存专题研究][research]也各自推进，aex 可以按选题需要采用已经完成的案例，两边都不必等对方。

[project]: /projects/aex
[readme]: https://github.com/Awesome-Embedded-Learning-Studio/aex/blob/e939966c31ae9fb2178e4203367164da6e882236/README.md
[docs]: https://github.com/Awesome-Embedded-Learning-Studio/aex/blob/e939966c31ae9fb2178e4203367164da6e882236/documentation/index.md
[build]: https://github.com/Awesome-Embedded-Learning-Studio/aex/blob/e939966c31ae9fb2178e4203367164da6e882236/CMakeLists.txt
[language]: /plans/tutorial-awesome-modern-cpp
[research]: /plans/cpp-research
