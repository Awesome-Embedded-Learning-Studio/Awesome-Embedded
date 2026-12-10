---
title: "项目规划"
---

# 项目规划

从这里查 AELS（Awesome Embedded Learning Studio）第二年的交付目标和验收方式，或直接查下方的各仓规划。想选课或换路线，去[学习地图](/roadmap/)。想看各阶段做到哪一步，去[路线与进行中](/todo/)。

## AELS 第二年年度规划

**周期：2026 年 12 月 8 日至 2027 年 12 月 8 日。** 总站约定交付方向、跨仓交接和验收证据。四个阶段只排先后，不分配月份。各仓自己排开发计划，有依赖的项目等依赖就绪后再验收，已经能做的实验可以继续推进。

### 第二年结束时，读者能做什么

我们主要面向学生和想继续学习的上班族，优先照顾汇编、C、C++ 和 Python，教学重点是 C++。每条学习路线都要写明没有开发板可以做到哪一步，读者做到那里就算跟上课程。课程的无板检查和项目的开发板验收分别记录。

- **完成一个嵌入式 Linux 工程。** 到 2027 年 12 月 8 日，[imx-forge](/plans/imx-forge) 交付一套能从源码复建的 i.MX6ULL Linux 系统和一组工程项目。读者能按同版教程构建并启动系统，选一个项目修改，重建镜像并复验。项目可以独立跟做，也能用 Buildroot（构建根文件系统的工具）装进同一份镜像。教程在项目用到引导、内核和设备树时讲清所需基础，分别附开发板与 QEMU 模拟器的复做步骤、运行记录和验证范围。[嵌入式 Linux 学习地图](/roadmap/03-linux/)可按平台选入口。
- **亲手写系统软件并运行。** 读者用汇编、C 或 C++ 编写程序。在 x86-64 电脑上尽可能运行或模拟，不要求模拟开发板的所有行为。在 Cortex-A 路线上，用现成 U-Boot 在 i.MX6ULL 上启动 Cinux，运行一个自写的用户程序。在单片机（MCU）路线上，在 STM32F103C8T6 Blue Pill 上验证自写的引导程序和应用。i.MX6ULL 是本年唯一要求实测的 Cortex-A 开发板，RK3506B、RK3568 和 RK3588 保留各自的长期方向。[单片机实践](/roadmap/02-mcu/)和[自研系统学习路线](/roadmap/04-specialty/)有课程入口。

自研范围从厂商固件交出控制权之后算起。我们沿用 PC 的 UEFI 固件和芯片内固化的 Boot ROM，允许复用开发板的内存初始化配置。PC、i.MX6ULL、Blue Pill 的独立引导由 bootflint 实现，Cinux 的 i.MX6ULL 验收仍用 U-Boot。单片机可用 ZerOS 实时内核或直接运行裸机程序，Cortex-A 的自研内核是 Cinux。读者编写用户程序时可沿用 GCC 工具链。Cinux 的「自编译」指它能运行 GCC 编译自身。

### 12 月 8 日交付与 2027 年底联合验收

**到 2027 年 12 月 8 日，bootflint 独立验收。** 从同一源码版本构建三份引导产物：在 x86-64 电脑上由 UEFI 进入 bootflint，再由 bootflint 从 U 盘启动指定 Linux；在 i.MX6ULL 上从 SD 卡进入 bootflint，再启动指定 Linux。两端都要进入命令行。Blue Pill 由 bootflint 启动应用，完成带镜像校验的串口更新，重启后运行新版。现成 U-Boot 在 ARM64 QEMU 中启动 Linux 的对照实验另验，不计入三端交付。见 [bootflint 规划](/plans/bootflint)。imx-forge 的 Linux 工程同样以 12 月 8 日为截止日，和 bootflint 分开验收。

**到 2027 年底（按公历年），Cinux 联合验收。** 在 x86-64 QEMU 中用 bootflint 装载独立 Cinux 内核，挂载 lightroot 组装的根文件系统并进入 CFBox 命令行。再在同一套环境中启动由 visor 提供界面框架的 vesper 桌面，从桌面打开、操作并关闭一个 CFDesktop 独立应用。命令行验收记录启动、文件读写和自写程序的运行，图形验收记录桌面启动、应用输入与响应。两项共用一份版本清单，都须通过。桌面和应用在 Cinux 本机执行，远程显示不算。这项验收不替代 12 月 8 日的 bootflint 三端验收，也不改变第三阶段在 i.MX6ULL 上用 U-Boot 启动 Cinux 的验收。组件分工和复做要求见 [Cinux 联合规划](/plans/cinux)及 [Cinux-Book 同版教学规划](/plans/cinux-book)。

### 四个交付阶段

开工前，各仓确认自己的定位和年度目标，中心站准备展示阶段进度。开工准备不计入下面的交付阶段。

#### 第一阶段：公共基础与实践入口

- 把已有教程和实验接起来。读者从 EmbedBox 进入 C-Journey 或 ModernCPP，也可以按手头的平台找到 ST-Forge、imx-forge 或 rk-forge 的现有入门内容。这一阶段不要求新写平台实验，不等 ST-Forge 的点灯模板调整或 imx-forge 选定综合实验。
- 课程的「下一步」写明接到哪个仓的哪一章、需要什么基础、运行什么命令、看到什么算对，并按[学习地图的版本与交接约定](/roadmap/#版本怎样协作)记录。总站的学习关系图要能点到这些现有入口。

**验收：** 读者能从公共入口找到所选路线的第一个实验。只学语言的读者编译并运行第一个程序后，就能进入语言主课，无须完成 EmbedBox 的无板实验。

#### 第二阶段：单片机线成型

- ST-Forge 前半年研究 Cortex-M3 和 STM32F103，后半年重点做常见外设控制与通信协议，由仓内选实验并标记验证范围。ModernCPP 的 F103 教程补上可跟做的 I2C 实验，模式站已有日志系列，对象池、侵入式容器和中断安全按例程需要补。ModernCPP 的 F407 内容只做一个迁移案例；ModernCPP 和 ST-Forge 互链共用例程。可对照 [ModernCPP 的 F103 教程站](https://awesome-embedded-learning-studio.github.io/Tutorial_AwesomeModernCPP/vol8-domains/embedded/f103/)。
- ZerOS 保持 Cortex-M3 基线，在一块 Cortex-M4 开发板上验证任务切换、定时唤醒和中断交接，并在 Linux 和原生 Windows 上跑同一份无板任务实验。Cortex-A 单核 QEMU 只作探索，不影响本阶段验收。读者可选 [ZerOS 连载](https://awesome-embedded-learning-studio.github.io/Tutorial_AwesomeModernCPP/vol8-domains/embedded/zeros/)跟写实时内核。
- bootflint 先在 QEMU 启动一个独立编译的应用，再到 Blue Pill 验证串口更新。micro-forge 用 ST-Forge 的 GCC 固件验证本地模拟。网页模拟属于第二年交付，不作为本阶段的前置。首批网页实验和接入方式由 ST-Forge 与 micro-forge 按教学需要和模拟能力决定。

**验收：** 读者用 ST-Forge 选定的实验验证 Blue Pill 上的常见外设控制。bootflint 单独验证串口镜像校验与重启后运行新版应用。没有开发板的读者能跟做 ST-Forge 已适配的本地模拟实验，也能在 QEMU 中复做 bootflint 的应用交接。模拟结果不能代替 Blue Pill 的串口更新实测。

#### 第三阶段：嵌入式 Linux 工程与自研系统

i.MX6ULL 用于 Linux 工程、Cinux 开发板运行和 bootflint 独立启动，三项可对照日志，各自验收。

- **imx-forge Linux 工程。** 读者按同版教程从源码构建并启动基础系统，改一个项目，重建镜像并复验。开发板和 QEMU 各有可复做的步骤和运行记录。rk-forge 不作为前置。imx-forge 与 CFDesktop 合作的板端小桌面镜像单列为可选目标，等重构后的 CFDesktop 在板上跑通再确定是否纳入必验。基础系统和项目不等桌面。
- **Cinux 在 i.MX6ULL 上运行。** 用 U-Boot 装载 ARMv7 内核，挂载根文件系统，进入命令行并运行一个自写程序。验收保留开发板从上电起的串口日志，还要能在 QEMU 重放同一路径。这项验收不等 bootflint 的 Cortex-A 移植、Linux 综合实验或 Cinux 版 CFBox。CFBox 此前在 i.MX6ULL 上作为首个用户态进程运行的记录来自 Linux，Cinux 版另在年底联合验收。Cinux-Book 把稳定的 ARMv7 内容写成可复做的教学站，并把浏览器里的 Cinux 实验接进课程，让页面检查读者输入的命令和输出。
- **bootflint 独立引导 PC 与 i.MX6ULL。** 完成 Cortex-M 的应用交接后，两端移植可以并行。i.MX6ULL 提前验证 SD 卡断电后重新上电启动，PC 先在 QEMU 复做 UEFI 启动。最终两端都要在实际设备上经 bootflint 启动指定 Linux 并进入命令行，与 Blue Pill 一起记录源码版本、配置和验证范围。ARM64 QEMU 的 U-Boot 对照实验可以和 Cortex-M 验证并行，单独交付复做步骤和交接日志，不作为 Cinux 或 imx-forge 的前置。

#### 第四阶段：把成果交给读者

- 教学仓各自发布课程 PDF，ModernCPP 和 imx-forge 沿用现有流程，其他教学仓按自己的站点结构选做法。总站汇集下载入口。工具仓和产品仓不要求另做 PDF。
- aex 跑通 AELS 的 C++ 视频站和共享基础库分发。读者从视频能找到同版可复做示例，各仓可按需接入基础库。其他主题的视频暂留各仓，不列入 aex 的本年验收。
- 各仓用 [aels-standard 已发布的 TODO 模板](https://github.com/Awesome-Embedded-Learning-Studio/aels-standard/tree/main/todo)登记目标和进度。中心站链接各仓自己的任务清单，只在站内同步阶段级变动。

**验收：** 读者能在总站找到各路线已发布的课程 PDF、视频入口和阶段进度。aex 另验 C++ 视频对应的同版示例可以复做，基础库能接入独立示例。

### 并行专题与中心站职责

[eai 专题](/plans/eai)不作为任何阶段的前置。到 2027 年 12 月 8 日，读者能在普通电脑上运行并解释一个 AI 推理示例，还能说明部署到嵌入式设备时要改哪些部分、怎样验证。桌面实验不等开发板，嵌入式部署按可用硬件验证，不指定必验板卡。可从 ModernCPP 的 TinyInferCpp 桌面项目接入。

中心站继续维护学习关系、跨仓交接、阶段进度、课程 PDF 入口和周报。各仓自己维护教程、代码、测试、任务及版本。下方的中心站建设页是长期建设规划，年度建设事项暂不细排。

## 各仓规划

已有规划的仓库直接查对应页面。工具、迁移和配套仓库见[其他仓库的定位与交接](/plans/repository-roles)。

- [中心站长期建设规划（Awesome-Embedded）](/plans/central-station)
- [Cinux 内核与联合交付规划](/plans/cinux)
- [Cinux-Book 教程规划](/plans/cinux-book)
- [CFBox 用户态工具规划](/plans/cfbox)
- [vesper 桌面规划](/plans/vesper)
- [CFDesktop 规划](/plans/cfdesktop)
- [imx-forge 规划](/plans/imx-forge)
- [rk-forge 规划](/plans/rk-forge)
- [eai 规划](/plans/eai)
- [Tutorial_AwesomeModernCPP 规划](/plans/tutorial-awesome-modern-cpp)
- [Tutorial_AwesomeQt 规划](/plans/tutorial-awesome-qt)。第二年收尾进阶层的文风修订，清完待审项，补齐专家层的信号槽与事件循环两篇。嵌入式 Qt 教程等 lightroot 的 QEMU 镜像样例就绪后开工。
- [C-Journey 规划](/plans/c-journey)
- [EmbedBox 规划](/plans/embedbox)
- [ST-Forge 规划](/plans/st-forge)
- [Tutorial_AwesomeHardware 硬件笔记规划](/plans/tutorial-awesome-hardware)
- [aex 视频站与 C++ 基础库规划](/plans/aex)。已并入 CFDesktop 的旧同名基础库由 CFDesktop 维护。
- [C++ 专题研究规划：配置文件与内存](/plans/cpp-research)，由 Tutorial_cpp_SimpleIniParser 和 anatomy_memory 两仓共用。
- [RTOSHub 规划](/plans/rtoshub)
- [ZerOS 规划](/plans/zeros)
- [PenguinLab 规划](/plans/penguin-lab)
- [devtree-journey 规划](/plans/devtree-journey)
- [lightroot 规划](/plans/lightroot)。除镜像交付外，更新 README 的状态说明和过时的厂商源码引用。
- [micro-forge 规划](/plans/micro-forge)
- [bootflint 规划](/plans/bootflint)
