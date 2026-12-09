---
title: "Tutorial_AwesomeModernCPP 规划"
---

# Tutorial_AwesomeModernCPP 规划

[**Tutorial_AwesomeModernCPP**][repo]（简称 TAMCPP）是一套现代 C++ 教程，按十卷组织，从 C 语言基础讲到现代 C++、软件工程和领域实践。教程正文与配套代码放在同一个仓库，也可以在[教程站][site]阅读。

## 第二年目标

到 2027 年 12 月 8 日，TAMCPP 的核心教程在普通 Markdown 和网站上都能顺畅阅读。读者从卷一出发，能按目标选路，做完一个可验证的现代 C++ 项目，并按发布版本找到对应教程和代码。

## 当前进展

以下状态以 TAMCPP 公开主分支的[提交 `7be720b5`][baseline]为准。

- [卷七软件工程实践][engineering]已有正文和配套 `greet` 示例。[版本管理与发布][release-chapter]等文章仍标为初稿。
- STM32F103 已有 LED 和 UART 串口教程。[F103 模式站][patterns]已有日志组件系列，其中还没有对象池、侵入式容器和中断安全的专题教程。[I2C 传感器驱动][i2c]和 [F103 到 F407 的迁移][migration]仍是占位页。
- [TinyInferCpp 的 Dense 阶段][dense]已有全连接层的教程、实现和测试。完整的桌面推理项目仍是本年交付项。
- [编译与链接卷首页][compilation]注明已重写 16 篇。[Cinux-Book 衔接导读][os-guide]已经给出前置知识、构建方法和跟读入口。

## 并行推进的方向

### 持续改善教程与阅读体验

持续修订核心教程的讲解顺序、代码说明和章节导航。读者只打开普通 Markdown，也能找到前置知识、示例代码和下一篇。网站可以用交互组件辅助理解，但必要的说明、步骤和结果要在普通 Markdown 里读得到。

### 从卷一选路，按需要接到其他仓库

所有路线都以卷一为入口。初学者按顺序读，已经会 C 或做过嵌入式开发的读者可以跳过熟悉的内容，直接找到需要补的现代 C++ 知识。每条路线说明哪些章节必读、能做完什么项目，以及读者准备好后可以去哪继续。

缺少工具基础时，读者可以到 [EmbedBox](/projects/embedbox) 补齐，再回到原路线。想继续练 C++ 工程实践，可接 [aex](/projects/aex)。想深入 STM32 或实时系统，可分别接 [ST-Forge](/projects/st-forge) 和 [ZerOS](/projects/zeros)。想跟写 x86-64 操作系统，可接 [Cinux-Book](/projects/cinux-book)。对设备上的 AI 感兴趣，可以做完桌面推理项目后再看 [eai 的教学规划](/plans/eai)。

### 做完重点教学项目

- **卷七软件工程实践。** 审阅并明确必读篇目，让读者沿着同一个 `greet` 小项目完成构建、测试和发布。
- **STM32 实践。** 让读者在 Renode 模拟器里跑通 STM32F103 的 LED 和 UART 示例，并补上可验证的 I2C 传感器驱动练习。STM32F407 只做一个从 F103 迁移的示例，讲清哪些配置要换、哪些应用代码能保留。与 ST-Forge 共用的示例相互链接，各自讲清本路线的学习重点。
- **TinyInferCpp。** 让读者在桌面电脑上跑完一次端到端推理，用固定输入核对输出。设备侧的后续实践指向 eai。第二年不把微控制器（MCU）移植列为验收条件。

### 持续验证示例

为核心示例写清工具版本、运行环境、执行步骤和预期结果。能自动检查的就放进持续集成（CI），让修改后能重跑。教程分别标明哪些结果来自桌面电脑、哪些来自模拟器，哪些已在开发板上测过。需要开发板的测试写明板型和观测方法，没有测过就明确标注。

### 让发布版本能查到教程和代码

沿用[现有 PDF 构建与发布流程][pdf]。每次课程发布都标明对应的源码版本，并给出网站、PDF 和示例代码的入口。新版发布后，读者仍能从旧发布说明打开同版 PDF，并通过固定版本标签或提交找到对应的 Markdown 和示例代码。

## 计划范围

第二年集中维护核心阅读路线和上面的教学项目，不重写十卷，编译与链接卷也不再安排整卷重写。不扩展到 ESP32 或完整的 STM32F4 教程。中文内容稳定后再安排英文更新。除年度目标的截止日外，本页不设阶段日期。

## 相关链接

- [项目页](/projects/tutorial-awesome-modern-cpp)
- [学习地图 · 语言基础](/roadmap/01-fundamentals/)
- [中心站建设规划](/plans/central-station)
- [路线与进行中](/todo/)

[repo]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP
[site]: https://awesome-embedded-learning-studio.github.io/Tutorial_AwesomeModernCPP/
[baseline]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/commit/7be720b5d5261bf948520a367b60e28858b62db7
[engineering]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/blob/7be720b5/documents/vol7-engineering/index.md
[release-chapter]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/blob/7be720b5/documents/vol7-engineering/chapter06-ci-release/03-versioning-and-release.md#L23-L26
[patterns]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/blob/7be720b5/documents/vol8-domains/embedded/f103/06-patterns/index.md
[i2c]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/blob/7be720b5/documents/vol8-domains/embedded/f103/05-i2c/index.md
[migration]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/blob/7be720b5/documents/vol8-domains/embedded/f103/07-f103-to-f407/index.md
[dense]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/blob/7be720b5/documents/vol8-domains/ai/tiny_ml/stage2/index.md
[compilation]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/blob/7be720b5/documents/compilation/index.md
[os-guide]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/blob/7be720b5/documents/vol8-domains/operating-system/index.md
[pdf]: https://github.com/Awesome-Embedded-Learning-Studio/Tutorial_AwesomeModernCPP/blob/7be720b5/.github/workflows/pdf.yml
