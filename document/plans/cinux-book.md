---
title: "Cinux-Book 规划"
---

# Cinux-Book 规划

Cinux-Book 把 [Cinux 主仓][cinux-plan]的已发布能力整理成中文教程。读者可以照着同一版源码和说明构建、启动、检查结果，也可以回到旧章节，按当时的代码重走从引导扇区到用户态桌面的开发过程。

## 跟哪一版 Cinux

教学主线跟随 Cinux 最新的正式发布版，用该版本的发布标签或对应提交号确定源码基线，不追主分支上尚未发布的实验。当前的正式发布入口是 [Cinux v1.0.1][current-release]。每次更新教程入口时，标明它对应的 Cinux 发布、Cinux-Book 源码与示例版本，不让读者用新版正文搭配旧版代码。旧版保留稳定入口，方便已经开始跟做的读者继续，也方便回查某个设计何时改过。

[在线教程站][site]已上线，改版时继续保留原有章节及其版本入口。早期课程按十个阶段从 MBR（磁盘开头的引导记录）和引导程序讲起，经过内存、进程、系统调用、文件系统，最后做到图形桌面和多进程。早期 README 曾说明可以用 Ubuntu 24.04 默认编译器构建，那条说明只适用于它对应的旧版本。当前的[仓库 README][readme]使用 C++23，列出的最低 GCC 版本是 14，并提供 QEMU 的命令行与图形入口。旧路线按旧版环境复做，最新版按当次发布附带的要求复做。

## 让读者能复做并排错

每条可运行的教学路线都给出固定版本的源码和产物链接，注明构建目录、工具链与模拟器版本、所需配置、完整命令和预期结果。读者能从干净的构建目录开始，拿到和该章对应的程序或镜像，再按步骤启动和检查。遇到已知错误，教程写清能观察到的现象、怎样区分失败阶段、修正后从哪一步重跑。串口日志和演示记录标明来源版本，不用别的版本的截图代替本章结果。

保留 ARMv7 QEMU 跟做路线和浏览器体验入口，各自标明适用版本、能观察的结果和限制。浏览器实验已有基础；接下来把它接入课程页，让读者不装 QEMU 也能输入命令、对照预期输出，并能查到对应教程与源码。它们都有各自的用途，不代替下文的 x86-64 QEMU 联合验收。

## 同版复做 2027 年底的联合路径

在 Cinux 联合验收交付时，Cinux-Book 以它采用的同一个 Cinux 正式发布版为基线。教程用同一组组件版本和配置，在 x86-64 QEMU 中复做 [bootflint][bootflint-plan] 装载独立内核、挂载 [lightroot][lightroot-plan] 组装的根文件系统、进入 [CFBox][cfbox-plan] shell 的命令行路径，再复做由 visor 支持的 [vesper][vesper-plan] 在 Cinux 本机打开并操作 [CFDesktop][cfdesktop-plan] 独立应用的图形路径。

两条路径都给出步骤和运行记录。读者可以对照版本、配置、串口日志和应用交互记录，分别检查命令行和图形结果。应用在 Cinux 上执行，不用远程执行或窗口转发代替。旧版引导教程与历史演示继续保留，但不当作这条联合路径的验证记录。

## 相关链接

- [Cinux-Book 项目页][project]
- [Cinux 正式发布列表][releases]
- [从引导到桌面的教程主线][journey]
- [学习地图：Cinux 产品与教学重放][roadmap]

[project]: /projects/cinux-book
[readme]: https://github.com/Awesome-Embedded-Learning-Studio/Cinux-Book/blob/main/README.md
[site]: https://awesome-embedded-learning-studio.github.io/Cinux-Book/
[journey]: https://awesome-embedded-learning-studio.github.io/Cinux-Book/journey/
[roadmap]: /roadmap/04-specialty/
[cinux-plan]: /plans/cinux
[releases]: https://github.com/Awesome-Embedded-Learning-Studio/Cinux/releases
[current-release]: https://github.com/Awesome-Embedded-Learning-Studio/Cinux/releases/tag/v1.0.1
[bootflint-plan]: /plans/bootflint
[lightroot-plan]: /plans/lightroot
[cfbox-plan]: /plans/cfbox
[vesper-plan]: /plans/vesper
[cfdesktop-plan]: /plans/cfdesktop
