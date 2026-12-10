---
title: "bootflint 规划"
---

# bootflint 规划

[bootflint][repo] 是 AELS 的自研引导程序和教学仓。读者从复位后的第一段代码出发，亲手写出能装载并启动系统或应用的小型引导器。仓里的[六册源码读法][tutorials]用已有项目解释启动链上的设计，可以和自研实现互相对照。

## 第二年目标

到 2027 年 12 月 8 日，bootflint 从同一源码版本交付三份引导产物。在一台 x86-64 UEFI 电脑上从 U 盘、在 i.MX6ULL 上从 SD 卡分别独立启动指定的 Linux 并进入命令行。在 Blue Pill 上独立启动一个应用，完成带镜像校验的串口更新，重启后运行新版应用。另交现成 U-Boot 在 ARM64 QEMU 启动 Linux 的对照实验，单独验收。

## 2027 年底与 Cinux 的联合验收

bootflint 另交一条 x86-64 QEMU 引导路径：装载 [Cinux 独立内核][cinux-plan]，按约定传递启动信息并交出控制权。联合验收随后检查 Cinux 挂载 [lightroot][lightroot-plan] 组装的根文件系统、进入 [CFBox][cfbox-plan] shell，以及在本机启动由 visor 支持的 [vesper][vesper-plan] 并操作一个 [CFDesktop][cfdesktop-plan] 独立应用。命令行和图形两项均须通过，图形不以远程执行替代。bootflint 的职责到内核接手为止。

随联合验收记录 bootflint 与 Cinux 的版本、引导交接接口、QEMU 配置、构建与启动步骤，以及从装载到内核接手的日志。该记录与命令行、图形的运行记录使用同一套版本和配置。联合路径不替代 12 月 8 日的任何一项交付，也不计入自研三端或 ARM64 QEMU 的 U-Boot 对照实验。

## 当前进展

仓库已公开，现状以[主分支提交 `f939684`][baseline]为准。自研路线已有[复位、启动代码和串口输出的第一章][journey]，该版本已编译并在 QEMU 的 Cortex-M3 机型上观察到预期串口输出。这只验证了最小固件的入口，还没有验证应用跳转、串口更新或开发板启动。

[U-Boot 源码册][uboot-book]已有从复位到交接内核的读法，主要使用 ARM64 QEMU 的配置。[书末的实验清单][uboot-checklist]仍列着一次端到端启动，不能把源码阅读当成运行验证。

## 小规划

### 从 Cortex-M 开始

在 QEMU 中从复位跑到 bootflint，再启动一个独立编译的应用。确认引导程序和应用各自的输出之后，移植到 STM32F103C8T6 Blue Pill。用串口更新一份合法镜像，确认校验通过、重启后新版应用运行。用不符合校验的测试镜像验证引导程序会拒绝它。两项实测分别留记录，无板读者可以先跟模拟器里的应用交接。

### 补一份现成 U-Boot 的交接实验

这项可以和 Cortex-M 并行。在 ARM64 QEMU 里用现成 U-Boot 启动指定的 Linux，记录 U-Boot 装载内核、传递设备树和 Linux 接手的过程，指出日志与源码对应的位置。可以与 [devtree-journey](/plans/devtree-journey) 共用机型和内核，不要求它的 `edtc` 先完成。这个实验单独交付，不计入自研三端。

### 让 i.MX6ULL 从 SD 卡独立启动

提前验证断电后重新上电，芯片能从 SD 卡加载 bootflint。复用适配开发板的内存初始化配置，再由 bootflint 读取指定的 Linux 内核和设备树、传参并交接，直到进入命令行。用现成 U-Boot 中转只用于调试，最后验收要看无中转的上电记录。

### 让一台 x86-64 UEFI 电脑从 U 盘启动

UEFI 是电脑固件提供的启动接口。先在 QEMU 复做固件启动 bootflint、由 bootflint 读取并启动 Linux 的完整过程，再用一台选定的电脑从 U 盘验证，记录命令行启动结果。不以 QEMU 的记录抵替这台电脑上的结果，也不等 Cinux 的 UEFI 入口。

### 发布可复做的版本

用同一源码版本分别构建三端产物。每端只验一种启动方式和一个指定系统或应用。发布时附工具链版本、配置、启动步骤与记录，标明哪些结果来自实际设备，哪些来自模拟器。具体移植顺序、镜像格式和测试实现由 bootflint 仓内安排。

## 交接与范围

- 独立启动可以沿用 PC 的 UEFI、芯片里固化的 Boot ROM 和开发板已有的内存初始化配置。bootflint 自己负责装载目标和交接，不以完整的 U-Boot 或 GRUB 中转作为验收。不要求重写厂商固件。
- 从 [ST-Forge](/plans/st-forge) 的串口与固件实验接读者。后续可以用 [ZerOS](/projects/zeros) 的个人分支作应用对照，不改 ZerOS 上游。[imx-forge](/plans/imx-forge) 提供 i.MX6ULL 的启动、板级配置和 Linux 测试基线。
- Cinux 在 i.MX6ULL 上运行的原定验收仍沿用现成 U-Boot，与 bootflint 在该板上独立引导 Linux 各自验收。本年不要求启动菜单、网络启动、远程固件更新、旧 BIOS 兼容或更多开发板。

## 相关链接

- [GitHub 仓库][repo]
- [bootflint 旅程][journey]
- [bootflint 教程索引][tutorials]
- [路线与进行中](/todo/)

[repo]: https://github.com/Awesome-Embedded-Learning-Studio/bootflint
[baseline]: https://github.com/Awesome-Embedded-Learning-Studio/bootflint/commit/f93968417d5340351c64460f9a6571eef2b641ff
[journey]: https://github.com/Awesome-Embedded-Learning-Studio/bootflint/blob/f93968417d5340351c64460f9a6571eef2b641ff/document/journey/index.md
[tutorials]: https://github.com/Awesome-Embedded-Learning-Studio/bootflint/blob/f93968417d5340351c64460f9a6571eef2b641ff/document/tutorials/index.md
[uboot-book]: https://github.com/Awesome-Embedded-Learning-Studio/bootflint/blob/f93968417d5340351c64460f9a6571eef2b641ff/document/tutorials/vol4-uboot/index.md
[uboot-checklist]: https://github.com/Awesome-Embedded-Learning-Studio/bootflint/blob/f93968417d5340351c64460f9a6571eef2b641ff/document/tutorials/vol4-uboot/12-test-compare/12-7.md#L51-L53
[cinux-plan]: /plans/cinux
[lightroot-plan]: /plans/lightroot
[cfbox-plan]: /plans/cfbox
[vesper-plan]: /plans/vesper
[cfdesktop-plan]: /plans/cfdesktop
