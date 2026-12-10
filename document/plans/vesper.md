---
title: "vesper 规划"
---

# vesper 规划

vesper 的目标是做一个真正能用的桌面。它以用户态程序运行，由操作系统管理进程和设备。我们参考 Windows 里好用的界面和操作习惯，比如在文件浏览器里双击启动程序，也希望做到 macOS 那样顺滑、跟手。我们会保留 vesper 自己的视觉风格。

## 现在在 Linux 上能做什么

按[当前版本的 vesper README][vesper-readme]，用户可以拖动窗口，单击选中桌面图标，双击图标启动程序，也可以在内建终端里运行 Bash。应用可以通过 Wayland 协议直接在桌面上开窗。使用另一套窗口协议 X11 的应用，也能借助 XWayland 在同一个桌面上开窗。[visor][ui-framework] 为桌面提供控件、绘制和输入方面的框架支持。

开发时可以在 Linux 的 X11 窗口里查看桌面，也可以在 QEMU/KVM 虚拟机里试键鼠交互。虚拟机里仍在运行 Linux：vesper 用 `fbdev` 输出画面，通过 `evdev` 接收输入。这条路径不依赖现成的桌面环境，也和微控制器上的固件是两回事。Linux 是当前的开发起点，首次演示的运行平台尚未选定。

## 用原生应用验证桌面好不好用

第一次演示时，用户在文件浏览器里打开一个已可访问的磁盘，找到一个为 vesper 准备的原生应用，双击运行，然后打开应用所在的目录。用户在桌面里就能完成这些操作，不用切到终端输命令。

双击后，桌面应让用户看得出应用正在启动。等待时，用户仍能继续用键鼠操作，窗口也能照常拖动和切换。如果启动失败，桌面应指出哪个应用没能打开，并在能判断原因时说明用户可以检查什么，例如这个文件是否有执行权限。这次演示看的是实际操作是否顺手，不设帧率或响应时间指标。

## 2027 年底在 Cinux 上联合验收

这项验收必须在 2027 年底前完成，与首次可用性演示分开。首次演示的平台尚未选定。[Cinux 联合规划][cinux-plan]规定了共同的复现环境。验收者在 x86-64 QEMU 中用 bootflint 装载 Cinux 内核，挂载 [lightroot 根文件系统][lightroot-plan]，进入 [CFBox shell][cfbox-plan]。

接着，验收者在同一台虚拟机中启动 vesper，打开一个 [CFDesktop 独立 Qt 应用][cfdesktop-plan]。用户要能看到应用窗口，操作后看到相应输出，再关掉应用。vesper 和应用都在 Cinux 内原生执行，不用远程桌面、SSH 转发或其他远程方式代替。visor 在这项验收中只提供 vesper 所需的界面框架，不单列交付件。

## 可以另行探索的方向

以下方向可以分别推进，都不是首次演示的前提，也不列为年度必做项。

- **Windows 窗口内的模拟桌面**：在普通 Windows 窗口里呈现 vesper 桌面，不替换 Windows 桌面。
- **通过 SSH 显示单个远程 X11 应用**：应用仍在远端机器上运行，用户只在本地操作该应用的窗口，不接入整个远程桌面会话。前面提到的 XWayland 负责把 X11 窗口接入 Wayland 桌面，和 SSH 转发是两件事。
- **微控制器（MCU）小屏**：在固件里验证范围明确的小屏交互，不把完整桌面搬过去，也不在本页指定开发板。

一个现成的 Linux 或 Windows 二进制文件能否在另一种环境里运行，是另一个兼容性问题。首次演示只看用户能否在 vesper 里顺手使用本机应用。

[vesper-readme]: https://github.com/Awesome-Embedded-Learning-Studio/vesper/blob/92a6826b406efcef7aef53d95810e6776cd9c263/README.md
[ui-framework]: https://github.com/Awesome-Embedded-Learning-Studio/visor
[cinux-plan]: /plans/cinux
[lightroot-plan]: /plans/lightroot
[cfbox-plan]: /plans/cfbox
[cfdesktop-plan]: /plans/cfdesktop
