# 个人技术主页与学习笔记（Astro + Tailwind CSS v4 + TypeScript）

面向计算机专业学生的轻量个人技术主页与学习笔记博客，采用暗黑极客风与柔和紫蓝微渐变毛玻璃质感设计，支持深/浅色切换、Markdown 自动渲染、Shiki 双主题代码高亮、代码块一键复制以及按 Tag 标签筛选。

---

## 目录结构

```text
├── public/                     # 静态资源（favicon、头像占位图）
├── src/
│   ├── content.config.ts       # Astro Content Collections 配置（Zod Schema 校验）
│   ├── content/blog/           # Markdown 学习笔记目录（直接放入 .md 文件即可发布）
│   ├── data/
│   │   ├── site.ts             # 个人昵称、简介、技术标签、社交链接配置
│   │   └── projects.ts         # 首页展示项目列表
│   ├── layouts/                # 全局底座布局与笔记详情页布局
│   ├── components/             # 导航栏、主题切换、Hero、卡片与标签筛选组件
│   ├── pages/                  # 首页、笔记列表页、动态文章详情页
│   └── styles/global.css       # Tailwind v4 入口、深浅色变量、毛玻璃与 Shiki 样式
└── astro.config.mjs            # Astro 与 Shiki 双主题配置
```

---

## 本地运行与构建

1. 安装依赖：

```bash
npm install
```

2. 启动本地开发服务器（默认地址 `http://localhost:4321`）：

```bash
npm run dev
```

3. 运行生产构建与本地预览：

```bash
npm run build
npm run preview
```

---

## 如何自定义个人信息与项目

- **修改昵称、简介与社交链接**：编辑 [`src/data/site.ts`](src/data/site.ts)，修改后全站同步生效。
- **替换头像**：将个人头像放入 `public/` 目录，并在 [`src/data/site.ts`](src/data/site.ts) 中更新 `avatarPath`。
- **更新项目展示卡片**：编辑 [`src/data/projects.ts`](src/data/projects.ts)。

---

## 如何新增 Markdown 学习笔记

直接在 `src/content/blog/` 目录下新建 `.md` 文件（例如 `cs61a-recursion.md`），文件顶部写入以下 Frontmatter 元信息即可自动被收录并渲染：

```markdown
---
title: "CS 61A 笔记：环境帧与递归"
description: "记录本次实验遇到的典型递归边界问题与环境图画法。"
pubDate: 2026-12-05
tags: ["CS61A", "Python"]
draft: false
---

这里开始写 Markdown 正文，支持表格、引用与代码块高亮：

```cpp
#include <iostream>

int main() {
    std::cout << "Hello, Astro!" << std::endl;
    return 0;
}
```
```

- `draft: true` 的文章在开发与构建列表页中会自动过滤隐藏，适合存放未写完的草稿。
- `tags` 中的标签会自动出现在 `/blog` 页面顶部的筛选条中。
