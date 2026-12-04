// 站点全局个人信息与导航配置（修改此处即可同步更新全站展示）

export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  // 个人昵称与顶部终端标识
  nickname: 'Mikasa',
  terminalBrand: '~/Mikasa',

  // SEO 元信息
  siteTitle: 'Mikasa | 个人技术主页与学习笔记',
  siteDescription:
    '大一计算机专业学生的个人技术主页，记录 CS 61A、C++、LeetCode 与工程实践复盘。',

  // Hero 简介区文案与技术标签
  roleBadge: 'CS Freshman · 学习与构建中',
  bio: '计算机科学大一在读，专注于打牢编程基础、数据结构与算法思维。在这里沉淀 CS 61A、C++、LeetCode 题解与日常工程复盘。',
  avatarPath: '/avatar.png',
  techTags: ['Python', 'C++', 'CS 61A', 'LeetCode', 'TypeScript', 'Astro'],

  // 社交与联系链接占位（后续可替换为你的真实链接）
  socials: {
    github: 'https://github.com/your-username',
    email: 'mailto:hello@example.com',
    emailLabel: 'hello@example.com',
  },

  // 顶部导航菜单
  navItems: [
    { label: '首页', href: '/' },
    { label: '笔记', href: '/blog' },
    { label: '项目', href: '/#projects' },
  ] satisfies NavItem[],
};
