---
title: "CFDesktop 规划"
---

# CFDesktop 规划

CFDesktop 是基于 Qt 6 的嵌入式桌面框架，也维护一组可独立运行的小应用。到 2027 年底，[Cinux 联合验收][cinux]要选其中一个 Qt 应用，在 Cinux 上原生运行，并在 vesper 里显示窗口。CFDesktop 自己的桌面继续按原有路线开发。

## 选一个独立应用验证

计算器是建议首选，应用名单尚未定。按[CFDesktop 项目历史][status]，计算器是首个独立应用，当前源码仍有[独立的 `calculator` 构建目标][calculator]。如果选计算器，验收者在 vesper 窗口里输入一个表达式，看到计算结果，再关闭应用。换成其他独立应用时，也要能打开可见窗口、接收输入、看到相应输出并关闭。

## 提前查清应用需要哪些 Qt 组件

我们先用候选应用的构建目标确认直接依赖，再检查显示和输入所需的 Qt 平台插件、运行库与应用资源。以计算器为例，现有构建文件已经列出 Qt Core、Qt Widgets 和 QuarkWidgets，应用在 Cinux 上实际需要哪套图形后端以及哪些运行库，还要用小规模构建和运行试验确认。选定应用后，把版本和安装清单交给 [lightroot][lightroot]，供联合验收的 Cinux 镜像使用。

正式验收时，应用进程必须在 x86-64 QEMU 虚拟机内的 Cinux 上执行，窗口由 [vesper][vesper]呈现。Linux 上的构建或演示可作为对照，远端程序经 SSH 转发窗口、远程桌面或其他远程方式呈现都不能算通过。这次只要求一个独立应用及它实际用到的组件，不要求移植整套 Qt 或 CFDesktop 桌面。

## Linux 与 i.MX6ULL 各自推进

CFDesktop 继续在现有开发环境下验证自己的桌面和应用，不等 Cinux 适配。与 [imx-forge][imx] 合作的小桌面是给 Linux 基础系统增加的可选项目，单独构建和验收。imx-forge 的基础系统和项目可以独立交付，不以 CFDesktop 桌面就绪为前提。

## 相关链接

- [CFDesktop 项目页][project]
- [Cinux 联合验收与分工][cinux]
- [vesper 桌面规划][vesper]

[project]: /projects/cfdesktop
[status]: https://github.com/Awesome-Embedded-Learning-Studio/CFDesktop/blob/9fb06de77200107ba4b60a25e7f38001a1675f8a/document/status/current.md
[calculator]: https://github.com/Awesome-Embedded-Learning-Studio/CFDesktop/blob/9fb06de77200107ba4b60a25e7f38001a1675f8a/apps/calculator/CMakeLists.txt
[cinux]: /plans/cinux
[lightroot]: /plans/lightroot
[vesper]: /plans/vesper
[imx]: /plans/imx-forge
