---
title: "anatomy_memory"
---

# anatomy_memory

## 简介

内存池实战教程：从分析 `malloc` 的局限性开始，逐步实现 FreeList、ThreadCache 与 CentralPool，完成一个可测试、可分析的多层内存分配器，并涉及线程本地存储、Size Class 设计、基准测试与标准库 allocator 对接等进阶主题，配套系列视频教程。

它的态度是先证明正确、再谈性能：不预设「必然比 malloc 快」的结论，性能讨论建立在严谨的测量方法之上。

## 前置知识

- C++ 基础（类、指针、模板）
- 对内存管理有基本概念（栈 vs 堆）

## 与 AELS 的关系

属于教学线「C++ 工程实践」分组。从现有分配器和视频出发，用论文、源码和小实验研究内存管理。[aex](/projects/aex) 可以选用完成的案例，不限定研究进度。

## 链接

- [GitHub 仓库](https://github.com/Awesome-Embedded-Learning-Studio/anatomy_memory)
- [配置文件与内存研究规划](/plans/cpp-research)
