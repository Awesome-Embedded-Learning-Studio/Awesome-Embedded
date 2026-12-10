---
title: "lightroot 规划"
---

# lightroot 规划

lightroot 是组织公开的嵌入式根文件系统构建器。根文件系统（rootfs）里放着系统启动后用到的程序、配置和目录。我们用 lightroot 的配置描述包、依赖、工具链和镜像布局。其他发行版的根文件系统试做也放在本仓，不再另开仓库。

## 当前能核对什么

在[公开版本 `95e2b5b` 的 README][readme] 中，读者可以找到 i.MX6ULL 构建配置 `lightroot-imx.toml`。这份配置使用相邻的 imx-forge 源码，构建 U-Boot、Linux 和 BusyBox 根文件系统，再组装成可启动的 SD 卡镜像。这条构建路径与 [imx-forge 教程线][imx]选用 Buildroot 并行，教程不需要切换回 lightroot。

同一份 README 的状态段仍把依赖解析、构建执行和 BusyBox 根文件系统放在后续阶段，与前面列出的命令和 i.MX6ULL 构建说明未同步。更新状态段时要逐项核对哪些功能可用、哪些还在计划中。公开版本已经带有 [MIT 许可证][license]。

## Linux 和 Cinux 分开构建与验收

我们用同一套 lightroot 工具维护两份构建配置，分别为 Linux 和 Cinux 选包、工具链和镜像布局，产出各自的镜像。文档要写明构建所用的源码或发布版本、工具链、软件包版本，以及把指定版本装进对应镜像的步骤。读者要能按记录分别重建镜像并复验。

Linux 镜像继续走无开发板的 QEMU 路线。验收时，读者单独构建 Linux 镜像，再在 QEMU 中启动它，进入命令行并检查基本操作。这份结果单独记录，不等 Cinux 适配。镜像也可给 [Tutorial_AwesomeQt 的嵌入式路线][qt]提供无开发板的复现样例。

到 2027 年底，lightroot 要交付 [Cinux 联合验收][cinux]使用的根文件系统。我们先把 [CFBox][cfbox] 的 Cinux 构建装进镜像，在 x86-64 QEMU 的 Cinux 中验证能进入交互式 shell，并能列目录、读写文件、列进程和启动进程。确认命令行可用之后，再把 [vesper][vesper]（使用 visor 框架）、选定的一个 [CFDesktop 独立 Qt 应用][cfdesktop]及其所需运行组件装入 Cinux 镜像。验收记录注明 bootflint、独立 Cinux 内核和这份根文件系统的版本与构建方法。读者启动后进入 CFBox shell，运行一个自写程序，再用 vesper 打开图形应用，检查输入和输出并关闭。桌面和应用进程都在 Cinux 内运行，远程显示不替代此次验收。

## 镜像和板级验证的分工

lightroot 负责构建工具、包和镜像配置。[imx-forge][imx] 与 [rk-forge][rk] 仍负责各自的板级支持包和开发板验证。QEMU 镜像供没有开发板的读者复现，不用于证明某块开发板已经通过验证，也不承诺模拟所有开发板型号。其他发行版镜像仍可在本仓试做，选哪个发行版、做哪种镜像由对应需求决定，不属于 Cinux 联合验收。

## 相关链接

- [lightroot 项目页][project]
- [Cinux 联合验收与分工][cinux]
- [中心站建设规划][station]
- [组织路线与进行中][todo]

[readme]: https://github.com/Awesome-Embedded-Learning-Studio/lightroot/blob/95e2b5b0e30abf91a2c051e0ad085f712f4ca30e/README.md
[license]: https://github.com/Awesome-Embedded-Learning-Studio/lightroot/blob/95e2b5b0e30abf91a2c051e0ad085f712f4ca30e/LICENSE
[project]: /projects/lightroot
[imx]: /plans/imx-forge
[rk]: /plans/rk-forge
[qt]: /plans/tutorial-awesome-qt
[cinux]: /plans/cinux
[cfbox]: /plans/cfbox
[vesper]: /plans/vesper
[cfdesktop]: /plans/cfdesktop
[station]: /plans/central-station
[todo]: /todo/
