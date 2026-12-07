---
title: "aex"
---

# aex

## 简介

AELS 通用的 C++ 基础库，《现代 C++ 工程实践》系列讲的就是它怎么长出来：边做边讲，做出来的东西要有项目在用，做法讲成视频。仓库由原 engineering_cpp 改名而来，工程实践的教程与视频目录也收在这里。

库本身是 CMake INTERFACE 目标，只带使用要求、不带源文件，接进项目只需要链接目标：可以安装后用 `find_package` 找，也可以把仓库当子目录加进构建。需要 C++23 编译器和 CMake。

## 当前内容

- `include/aex`：编译期与运行时的探测工具，目前有编译器、C++ 版本、操作系统与能力检查，宿主绑定，以及 `source_location` 调试入口。
- `documentation/`：《现代 C++ 工程实践》的配套文档站，含视频总表与系列教程，系列教程从 ArgParser 起步。
- `example/video/legacy/`：通过 submodule 挂 [Tutorial_cpp_SimpleIniParser](/projects/tutorial-cpp-simple-ini-parser) 与 [anatomy_memory](/projects/anatomy-memory) 两个专题仓。

## 与 AELS 的关系

属于教学线「C++ 工程实践」分组：aex 讲库与横向工程方法，两个专题仓各自深入一个小工程。产品侧由 [QuarkWidgets](/projects/quark-widgets) 等按需消费这个库。

## 链接

- [GitHub 仓库](https://github.com/Awesome-Embedded-Learning-Studio/aex)
- [B 站《现代 C++ 工程实践》合集](https://space.bilibili.com/294645890/lists/7045956)
