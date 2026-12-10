---
title: "其他仓库的定位与交接"
---

# 其他仓库的定位与交接

这些仓库为课程、工程或组织维护提供配套能力。下文写明各仓负责什么、交给谁，以及什么情况下才切换读者入口。已有单独规划的仓库见[项目规划](/plans/)。

## 单片机驱动与串口工具

| 仓库 | 定位与交接 |
| --- | --- |
| [bareline](/projects/bareline) | 不用堆内存和异常的 C++23 嵌入式命令行库。命令行组件、主机测试和 Blue Pill 串口示例交给 libestdx。迁移不设独立年度目标。新入口能构建、复验且教程已切换后，才退役旧仓。 |
| [BareMetal-Drivers](/projects/baremetal-drivers) | 通用裸机 C 驱动与器件资料，现有板级实现以 STM32 为主。[ST-Forge](/plans/st-forge#驱动归并)接收通用层和板级适配，用同一份驱动在电脑的模拟总线及 Blue Pill 上分别验证。新仓的资产、测试和读者入口可用后再退役旧仓，不另排年度交付。 |
| [libestdx](/projects/libestdx) | C++23 嵌入式器件驱动库，按 ModernCPP 和 ST-Forge 的教程需求补驱动，不单列年度计划。接收 bareline 时保留电脑端回归测试，不引入 STM32 HAL（厂商硬件抽象库）依赖。在 Blue Pill 上复做串口帮助和 LED 控制，再切换示例与教程入口。ST-Forge 的 C 主课不依赖它。 |

## 构建与图形配套

| 仓库 | 定位与交接 |
| --- | --- |
| [buildmeter](/projects/buildmeter) | 观察长时间 GNU make 构建的进度。imx-forge 和 rk-forge 按固定版本使用。第二年保持可用，不列为学习步骤。 |
| [qt-compile-pipeline](/projects/qt-compile-pipeline) | 实验如何为 ARM 交叉构建 Qt。跟随 CFDesktop 和 Linux 板级支持软件的实际交付，是否独立保留由产品需求决定，不扩成通用的一键脚本。 |
| [QuarkWidgets](/projects/quark-widgets) | 为桌面产品和工具提供可复用的 Qt 控件。继续维护组件，理顺 CFDesktop 使用它的依赖，不改成教程仓。 |
| [visor](https://github.com/Awesome-Embedded-Learning-Studio/visor) | 为 [vesper](/plans/vesper)提供控件、绘制和输入所需的图形框架。在 2027 年底的 [Cinux 联合验收](/plans/cinux)中，只验证 vesper 本机运行所需的框架能力，不另列独立交付件。 |

## 教学组件与协作标准

| 仓库 | 定位与交接 |
| --- | --- |
| [loupe](https://github.com/Awesome-Embedded-Learning-Studio/loupe) | 维护教学仓可以复用的组件，不设独立年度目标。教学仓按需接入，自行负责使用组件的实验及验收。 |
| [aels-standard](https://github.com/Awesome-Embedded-Learning-Studio/aels-standard) | 维护 C/C++ 基线、共享持续集成、文档和协作规范。第二年定下 GitHub Issue 的使用办法，维护[已发布的 TODO 模板](https://github.com/Awesome-Embedded-Learning-Studio/aels-standard/tree/main/todo)。各仓用模板记录目标和进度，中心站从仓库目录指向各仓索引，标准仓不代写具体任务。 |

`rtl8733bu-linux-driver`、`miniwget`、`CFDeskit`、`CF-Gallery`、`Cinux-Base`、`Cinux-GUI`、`aels-prism` 和 `Project_MicroWatch` 已合并、移出组织或不纳入 AELS 跟踪，第二年不另列仓库定位。`miniwget` 的旧视频目录仍留在 [aex](/plans/aex)，续作按需选做。
