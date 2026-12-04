// 站内路径与静态资源前缀工具函数（适配 Astro base 子路径配置）

const rawBase = import.meta.env.BASE_URL || '/';
const normalizedBase = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

/**
 * 为站内页面路径或静态资源路径自动拼接 BASE_URL 前缀
 */
export function withBase(path: string): string {
  // 外链、邮件、电话或纯页内锚点保持原样
  if (/^(?:[a-z]+:|\/\/|#)/i.test(path)) {
    return path;
  }

  // 根路径统一返回带尾斜杠的站点根（如 /blog/）
  if (path === '/' || path === '') {
    return normalizedBase ? `${normalizedBase}/` : '/';
  }

  // 首页锚点链接（如 /#projects）拼接为 /blog/#projects
  if (path.startsWith('/#')) {
    return normalizedBase ? `${normalizedBase}/${path.slice(1)}` : path;
  }

  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${cleanPath}`;
}

/**
 * 从当前 URL pathname 中剥离 BASE_URL，返回标准逻辑路径用于导航高亮判断
 */
export function stripBase(pathname: string): string {
  let cleanPathname = pathname || '/';

  if (normalizedBase) {
    if (cleanPathname === normalizedBase || cleanPathname === `${normalizedBase}/`) {
      return '/';
    }
    if (cleanPathname.startsWith(`${normalizedBase}/`)) {
      cleanPathname = cleanPathname.slice(normalizedBase.length);
    }
  }

  if (cleanPathname.length > 1 && cleanPathname.endsWith('/')) {
    cleanPathname = cleanPathname.slice(0, -1);
  }

  return cleanPathname || '/';
}
