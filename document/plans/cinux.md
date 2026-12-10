---
title: "Cinux 线规划"
---

# Cinux 线规划

Cinux 主仓用来验证内核与操作系统设计，正式交付以独立内核为准。[Cinux-Book 教学规划][book-plan]把已发布的能力整理成能跟做的中文教程，同时保留从引导扇区写到桌面的开发史。主仓的每次实验不必同步写进教程。

## 2027 年底联合验收

到 2027 年底，Cinux 以独立内核交付。在 x86-64 QEMU 中用 bootflint 装载内核，挂载 lightroot 组装的根文件系统并进入 CFBox shell，再在 Cinux 本机启动由 visor 支持的 vesper，从桌面打开并操作一个 CFDesktop 独立应用。

这次验收分命令行和图形两项，两项都要通过。QEMU 模拟一台 x86-64 电脑，本机运行指程序在这台模拟机里的 Cinux 上执行。shell 是读入并执行用户命令的程序。

- **命令行。** 用 [bootflint][bootflint-plan] 装载独立发布的 Cinux 内核并交出控制权。内核挂载 [lightroot][lightroot-plan] 组装的根文件系统（系统启动后使用的程序、配置和目录），进入 [CFBox][cfbox-plan] 的 shell，检查目录、文件读写和进程列表，再启动一个自写程序并核对输出。
- **图形。** 在同一套验收环境中启动由 visor 提供图形框架支持的 [vesper][vesper-plan]，从桌面打开一个 [CFDesktop][cfdesktop-plan] 独立应用，并用键鼠操作，看到应用响应。vesper 和应用都在 Cinux 上运行，不能用远程执行或只转发窗口代替。计算器是建议示例，选其他能实际操作的独立应用也可以。

验收记录列明各组件及所选应用的版本或提交号、工具链与 QEMU 版本、构建选项、镜像配置和启动参数。发布时附从构建到运行的复做步骤，分别留下装载、挂载、shell 命令的日志和桌面启动、应用操作的运行记录。

这项验收只覆盖所选应用，不要求把整个 CFDesktop 桌面搬到 Cinux。ABI 指程序编译后与系统交互所遵循的二进制接口，这次不承诺对其他应用提供通用的 ABI 兼容。联合验收只指定 x86-64 QEMU，不再增加其他机型、开发板或启动方式。各项目已有的 12 月 8 日验收日期照旧。

## 原有开发板验收

Cinux 的 ARMv7 端口在 i.MX6ULL 开发板上继续沿用 U-Boot，进入 shell 并运行一个自写程序，保存串口日志。读者也能在 QEMU 重放同一路径。该阶段不等 vesper 适配，也无需改用 bootflint。

## 正式交付与接口

Cinux 的正式产物是可以单独取得和构建的内核，不捆绑默认引导程序或默认根文件系统。主仓会写清两处接口，供其他项目按同版配置接入：引导器如何装载内核、传递启动信息并交出控制权，以及根文件系统和用户态程序需要满足哪些条件才能挂载、启动和运行。说明以随版本验证过的接口为准，不用联合演示推断更宽的兼容范围。

旧引导器、单盘构建路线与主仓已有的桌面代码保留，供读者查开发史和跟做教程。vesper 作为用户态桌面独立维护，不并回 Cinux。主仓继续由维护者选择下一项内核实验，验证稳定后再进入教学，不为每次实验另排发布日期。

## 公开版本与开发记录

按 Cinux 公开主分支[提交 `d4df1fc` 的 README][baseline]，仓库使用 C++23，主线已到图形桌面与自编译的 `r35_gui_fin` 标签。README 的现有快速开始使用同一张磁盘镜像装入引导链和根文件系统，默认开发盘由 Buildroot 构建，也记录了换用外部 ext2 根文件系统的配置。`run` 用来进入串口 shell，`run_gui` 用来打开 QEMU 图形窗口，另有供 GDB 调试的目标。这些是现有路线的文档记录，不能作为年底联合验收已通过的证据。

2026-10-02 的组织快照记录 Cinux 有 42 星、9 fork，主语言为 C++，使用 MIT 许可证，当时记录的最近提交日期是 2026-08-23。此前公开资料列过 113 个系统调用、SMP 多核、TCP/IP、用户态图形桌面和 GCC 自举，也提供过预编译镜像及 GDB、VSCode 调试入口。早期路线图规划 13 个 Feature（功能）和约 50 个 Milestone（阶段目标）。2026-10-15 核对时，按开发站点计的内部记录已完成第 19 站，与公开 Milestone 编号的对应仍未核实。

对比 2026-07-20 和 2026-10-02 两份快照，Cinux 的星数从 31 增到 42，Cinux-Book 从 44 增到 56。Cinux-Book 当时有 3 fork，2026-10-02 仍有推送，是当期快照里最活跃的仓库。

两份快照也记录了仓库调整。Cinux-GUI 已删除，原先关于是否并回主仓或重写成另一套操作系统的讨论不再沿用。Cinux-Base 也已从组织仓库列表移除，其中不依赖标准库运行环境的基础类型和容器继续在 Cinux 主仓维护。维护公开项目页与 README 时，仍要核对旧仓库链接和桌面工作的归属。

## 相关链接

- [Cinux 项目页][project]与 [Cinux GitHub 仓库][repo]
- [Cinux-Book 项目页][book-project]、[Cinux-Book 仓库][book-repo]与[在线教程站][book-site]
- [学习地图：Cinux 产品与教学重放][roadmap]
- [组织路线与进行中][todo]

[project]: /projects/cinux
[repo]: https://github.com/Awesome-Embedded-Learning-Studio/Cinux
[baseline]: https://github.com/Awesome-Embedded-Learning-Studio/Cinux/blob/d4df1fc/README.md
[book-plan]: /plans/cinux-book
[book-project]: /projects/cinux-book
[book-repo]: https://github.com/Awesome-Embedded-Learning-Studio/Cinux-Book
[book-site]: https://awesome-embedded-learning-studio.github.io/Cinux-Book/
[bootflint-plan]: /plans/bootflint
[lightroot-plan]: /plans/lightroot
[cfbox-plan]: /plans/cfbox
[vesper-plan]: /plans/vesper
[cfdesktop-plan]: /plans/cfdesktop
[roadmap]: /roadmap/04-specialty/
[todo]: /todo/
