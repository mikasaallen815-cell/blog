// 首页项目展示区数据（后续可直接追加或替换为你自己的项目）

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  status: string;
  repoUrl: string;
  demoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: 'MiniScheme Interpreter',
    description:
      '基于 CS 61A Scheme 解释器实验延伸的轻量求值器练习，实现了词法分析、环境帧作用域与尾递归优化基础。',
    tags: ['Python', 'AST', 'CS 61A'],
    status: '2026 · 课程项目',
    repoUrl: 'https://github.com/your-username/mini-scheme',
    demoUrl: 'https://github.com/your-username/mini-scheme#readme',
  },
  {
    title: 'AlgoNotes CLI',
    description:
      '面向 C++ 与 LeetCode 刷题复盘的轻量笔记脚手架，一键生成带复杂度模板与测试用例占位的 Markdown 文件。',
    tags: ['C++', 'TypeScript', 'CLI'],
    status: '2026 · 工具实验',
    repoUrl: 'https://github.com/your-username/algonotes-cli',
  },
];
