---
title: "CFBox 规划"
---

# CFBox 规划

CFBox 是用 C++23 写的 Unix 命令行工具集。在 Linux 上，`sh`、`ls`、`ps` 等命令由同一个可执行文件提供，可以用命令名对应的符号链接调用。2027 年继续维护 Linux 上已有的行为，同时为 [Cinux 联合验收][cinux]移植一组够用的命令。

## Linux 继续维护什么

按[当前版本的 CFBox README][readme]，i.MX6ULL 上已有 CFBox 替代 BusyBox 的实测记录：CFBox 的 `init` 作为 PID 1，也就是系统启动的第一个用户态进程，执行启动脚本并进入 CFBox 的交互式 `sh`。该版 README 列出 123 个内置命令。Linux 路线继续维护已有命令和启动行为，不要求逐个写成教程。改动涉及两个平台时，Linux 仍用自己的构建和测试复验，板端启动记录也仍按原有范围核对。

## Cinux 上要交付什么

到 2027 年底，CFBox 要在 x86-64 的 QEMU 虚拟机中原生运行于 Cinux。验收者从 [lightroot 的 Cinux 根文件系统][lightroot]进入 CFBox 的交互式 shell，运行 `ls` 查看目录，在可写目录创建文件并读回内容，列出运行中的进程，再从 shell 启动一个自写程序并看到它的输出。这些操作都在 Cinux 虚拟机里执行。

CFBox 的 Linux 版和 Cinux 版分别面向各自的系统构建，不要求用同一个二进制文件。联合验收不要求 CFBox 担任 Cinux 的 PID 1，也不要求把 Linux 版的全部命令移过去。Cinux 路线会在命令行可用后继续验证 [vesper 桌面][vesper]和图形应用。

## 相关链接

- [CFBox 项目页][project]
- [Cinux 联合验收与分工][cinux]
- [lightroot 镜像规划][lightroot]

[readme]: https://github.com/Awesome-Embedded-Learning-Studio/CFBox/blob/6e8dd6fd87c549c5140cb09067ec43485c9cbcb6/README.md
[project]: /projects/cfbox
[cinux]: /plans/cinux
[lightroot]: /plans/lightroot
[vesper]: /plans/vesper
