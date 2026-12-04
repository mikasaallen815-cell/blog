// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Astro 站点核心配置（适配 GitHub Pages 子路径部署：https://mikasaallen815-cell.github.io/blog）
export default defineConfig({
  site: 'https://mikasaallen815-cell.github.io',
  base: '/blog',
  vite: {
    // 使用 Tailwind CSS v4 官方 Vite 插件
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      // 配置深/浅色双主题代码高亮，配合 global.css 切换
      themes: {
        light: 'github-light',
        dark: 'tokyo-night',
      },
      // 禁用默认内联颜色，交由 CSS 变量根据主题控制
      defaultColor: false,
      // 保持代码单行不自动折行，由外层容器横向滚动
      wrap: false,
    },
  },
});
