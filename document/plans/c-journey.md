---
title: "C-Journey 规划"
---

# C-Journey 规划

[**C-Journey**][repo] 是 AELS 的 C 语言主课，主要面向第一次学习编程的大学生。从搭环境和运行第一个程序开始，读者会学到怎样用 C 表达问题、读编译报错、排查程序行为，再把代码写成可以测试、维护和交给别人使用的程序与库。课程不要求读者学过别的编程语言，也不默认读者会用命令行或已经理解内存。

## 第二年目标

到 2027 年 12 月 8 日，C-Journey 的新版入门主线正式发布。第一次学编程的读者能在普通电脑上从搭环境开始，沿课程独立做完并交付一个小型通用 C 库。另一个人拿到代码和说明，能编译它、跑它的测试，再从自己的程序里调用它。读者能按发布版本找到同一版教程和示例。

这里的「通用」指库不依赖特定开发板或应用，能在普通电脑上构建，也能被另一个 C 程序复用。库只需要把一个用途做完整，不要求支持所有数据类型。

## 当前进展

以新版分支 `feat/new-stage` 的[提交 `2f983f8`][baseline]为核对依据。新版已确定将合入主线，在合入前不把它当成线上发布的课程。

- [新版目录][course]已有八个单元，从编译运行第一个程序讲到接口、测试、静态库与交付。[各章代码][examples]按正文目录组织。
- [结课示例][capstone]是一个整数动态数组，附接口说明、构建命令、测试和调用示例。本次把示例复制到干净目录，构建了库和调用示例，示例正常运行，21 项检查通过。该结果只覆盖结课样例。
- [持续集成][ci]已有站点构建、文章头校验和示例编译。当前示例检查会编译单个 C 源文件，但不会运行这些单文件示例，也未覆盖结课示例的 Makefile 测试流程。

## 第二年的建设方向

### 让新版成为默认学习路线

新版合入主线后，仓库首页、教程站和总站指向同一条路线。按实际跟学顺序审阅八个单元，补齐新手容易缺的解释和步骤。读者在每个关键步骤都能找到要做的事、做成时的输出，以及失败时从哪里查。

### 给每个单元补上可自查的练习

每个单元至少有一道需要读者自己改代码或解决问题的练习，附预期结果或可运行的测试。指针和动态内存一类的内容，要让读者能观察错误、解释发生了什么，再验证自己的修正。

### 让读者独立交付一个小型通用 C 库

保留动态数组作为跟做范例。结课时，读者独立做一个同等规模的小库，或在范例上实现一个没有逐步讲过的功能。交付物至少包括接口说明、构建方法、测试和调用示例。验收时，另一位读者能在干净目录按说明构建、测试，并让另一个 C 程序用上它。

### 让关键示例能反复验证

沿用仓库已有的持续集成，为关键示例补上运行结果检查，把结课项目的构建和测试一起跑起来。教程标明使用的工具、运行命令和预期结果。故意写错的反例单独标注，按各自要说明的现象检查，和正常示例分开。

### 发布能找回同版代码的课程

网站与普通 Markdown 都保留必要的步骤、代码链接和预期结果。每次正式发布都给出网站、同版 PDF 和配套代码的入口。新版发布后，读者仍能从旧版发布说明找到对应的 PDF、教程源码和示例。

### 告诉读者下一站怎么走

读者遇到工具问题时，可以去 [EmbedBox](/projects/embedbox) 查阅，再回到原章。想把 C 用在单片机上，可以从多文件构建和链接的基础接到 [ST-Forge](/projects/st-forge) 的点灯模板。想学现代 C++，从 [TAMCPP](/projects/tutorial-awesome-modern-cpp) 卷一进入，熟悉的 C 基础可以跳过。

## 计划范围

本年验收以新版的入门路线和小型通用 C 库为准。旧版嵌入式章节、QEMU 示例和深度系统编程不列入本年交付。逐章改什么、示例怎么测、工作怎么排，留给 C-Journey 仓内的执行计划。

## 相关链接

- [C-Journey 项目页](/projects/c-journey)
- [GitHub 仓库][repo]
- [在线文档站][site]
- [学习地图 · 工具、语言与工程基础](/roadmap/01-fundamentals/)
- [路线与进行中](/todo/)

[repo]: https://github.com/Awesome-Embedded-Learning-Studio/C-Journey
[site]: https://awesome-embedded-learning-studio.github.io/C-Journey/
[baseline]: https://github.com/Awesome-Embedded-Learning-Studio/C-Journey/commit/2f983f862633a901757076a032988a4e5c0c73d6
[course]: https://github.com/Awesome-Embedded-Learning-Studio/C-Journey/blob/2f983f8/documents/index.md
[examples]: https://github.com/Awesome-Embedded-Learning-Studio/C-Journey/blob/2f983f8/examples/README.md
[capstone]: https://github.com/Awesome-Embedded-Learning-Studio/C-Journey/blob/2f983f8/examples/08-library/38-deliver/README.md
[ci]: https://github.com/Awesome-Embedded-Learning-Studio/C-Journey/blob/2f983f8/.github/workflows/ci.yml
