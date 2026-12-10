---
title: "aex"
---

# aex

## 简介

aex 是 AELS 的视频站，也是共享 C++ 基础库的分发入口。第二年视频以 C++ 为主，从各仓的实际问题选题。适合讲解的问题可以做成视频项目，有跨仓复用价值的代码可以整理进基础库。其他主题的视频暂留各仓。

库本身是 CMake INTERFACE 目标，只带使用要求、不带源文件，接进项目只需要链接目标：可以安装后用 `find_package` 找，也可以把仓库当子目录加进构建。需要 C++23 编译器和 CMake。

## 当前内容

- `include/aex`：编译期与运行时的探测工具，目前有编译器、C++ 版本、操作系统与能力检查，宿主绑定，以及 `source_location` 调试入口。
- `documentation/`：《现代 C++ 工程实践》的配套文档站，含视频总表与系列教程，系列教程从 ArgParser 起步。
- `example/video/legacy/`：通过 submodule 挂 [Tutorial_cpp_SimpleIniParser](/projects/tutorial-cpp-simple-ini-parser) 与 [anatomy_memory](/projects/anatomy-memory) 两个专题仓。

## 与 AELS 的关系

aex 属于教学线「C++ 工程实践」分组。语言主课由 ModernCPP 负责。研究仓可提供成熟案例，各仓按需要选用基础库，不要求统一接入。

## 链接

- [视频站与基础库规划](/plans/aex)
- [GitHub 仓库](https://github.com/Awesome-Embedded-Learning-Studio/aex)
- [B 站《现代 C++ 工程实践》合集](https://space.bilibili.com/294645890/lists/7045956)
