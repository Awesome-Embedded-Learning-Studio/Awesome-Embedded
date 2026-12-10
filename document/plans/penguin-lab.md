---
title: "PenguinLab 规划"
---

# PenguinLab 规划

[PenguinLab][repo] 是 AELS 以 Linux 为主的操作系统学习与研究仓。基础用 Linux 讲解和做实验，研究按问题展开，涵盖内核各子系统、驱动、用户态、虚拟化和 Linux 上游进展。Windows 等系统的历史、演进和机制也可以单独研究，或用来对照 Linux 的设计取舍。

## 第二年目标

到 2027 年 12 月 8 日，PenguinLab 交付一条能独立跟完的 Linux 操作系统基础路线，发布内核机制研究、驱动实践和 Linux 上游分析各一份，并提供按问题查找的索引。读者能按所列版本和配置重跑实验，也能追溯分析的原始出处。

## 当前进展

以下情况以公开主分支的[提交 `fe48f40`][baseline]为准。

- [通识基础][foundations]已有内核构建、QEMU 启动和模块实验的说明，进程与线程、虚拟地址空间、用户态与内核态等内容仍有待核对的草稿。
- [内核子系统][kernel]和[驱动开发][drivers]已有专题资料。[`poll()` 示例][poll-example]包含内核模块、用户程序和一份 ARM64 QEMU 唤醒记录。[对应教程][poll-article]仍注明有输出待核对，这份旧记录不代表正文已全篇复验。

## 第二年的交付

### 一条以 Linux 为例的操作系统基础路线

沿一个 C 程序从启动到退出的过程，讲清程序、进程和线程的区别，CPU 怎样分配给可运行的线程，进程为什么各有自己的地址空间，以及程序怎样通过系统调用请内核读写文件。区分操作系统普遍要解决的问题与 Linux 的具体做法。

读者不需要先学过操作系统或编译过内核。可以用 `/proc` 观察进程状态和地址空间，用 `strace` 记录程序向内核发出的请求。做到读者能在说明的 Linux 环境中独立跟完实验，拿结果解释程序从启动、请求内核到退出的过程，就算交付。现有内核构建和 QEMU 环境教程按需引用。

### 首批研究专题与索引

| 成果 | 验收 |
| --- | --- |
| 内核机制研究 | 围绕一个具体行为，给出所用的源码版本与配置，说明实验观察到了什么、哪些条件会改变结果。 |
| 驱动实践 | 给出从驱动到用户程序的可复做示例，验证有数据时怎样读到、没数据时会怎样。 |
| Linux 上游分析 | 说明一项变化要解决的问题、方案和适用范围，链接原始讨论、提交或发布说明，区分仍在讨论、已经合并和已经随版本发布。能做版本对照就附结果，未验证的部分注明。 |

索引按问题整理，把已有教程、笔记、源码和实验记录接到相关专题。实验注明环境、配置、步骤、预期与实际结果。已有的 `poll()` 和等待队列材料可以用来试这套写法，具体选题、实现和发布顺序由 PenguinLab 自己定。不要求每个专题都用 C 或 C++ 复刻，也不要求每项研究都在 QEMU 中运行。

## 长期专题：Windows 与其他操作系统

研究可以独立讨论一种系统的历史和内核设计，也可以拿同一个问题做对照。例如看 Windows NT 怎样用句柄引用文件、进程等对象，再选打开文件这一项与 Linux 的文件描述符比较。专题注明系统版本，引用公开资料，区分实际观察到的行为和可以确认的内部实现。可以从一篇专题做起，不列为本年必交，也不另设一套 Windows 课程。

## 交接与范围

- PenguinLab 可以独立学习。做 [imx-forge](/projects/imx-forge) 或 [rk-forge](/projects/rk-forge) 项目时，也可以回来查通用内核机制和驱动行为。具体板卡的启动链、设备树配置和实测仍由平台仓负责。
- [Cinux](/projects/cinux) 可以用已有操作系统的研究结果作设计参照。Cinux 的实现和运行验收仍在自己的路线里。
- 本年不要求覆盖所有内核子系统，不规定定期更新，也不整批迁移旧教程或笔记。具体改哪些章节、练习和代码，由 PenguinLab 的仓内计划安排。

## 相关链接

- [项目目录 · PenguinLab](/projects/penguin-lab)
- [学习地图](/roadmap/)
- [路线与进行中](/todo/)
- [GitHub 仓库][repo]
- [在线文档站][site]

[repo]: https://github.com/Awesome-Embedded-Learning-Studio/PenguinLab
[site]: https://awesome-embedded-learning-studio.github.io/PenguinLab/
[baseline]: https://github.com/Awesome-Embedded-Learning-Studio/PenguinLab/commit/fe48f40fdeea9db9bd9e72e59d1cbe6e938b48c6
[foundations]: https://github.com/Awesome-Embedded-Learning-Studio/PenguinLab/blob/fe48f40/document/tutorials/foundations/index.md
[kernel]: https://github.com/Awesome-Embedded-Learning-Studio/PenguinLab/blob/fe48f40/document/tutorials/kernel/index.md
[drivers]: https://github.com/Awesome-Embedded-Learning-Studio/PenguinLab/blob/fe48f40/document/tutorials/drivers/index.md
[poll-example]: https://github.com/Awesome-Embedded-Learning-Studio/PenguinLab/blob/fe48f40/example/mini/03-poll/README.md#L32-L56
[poll-article]: https://github.com/Awesome-Embedded-Learning-Studio/PenguinLab/blob/fe48f40/document/tutorials/drivers/03-drv-poll.md#L15-L19
