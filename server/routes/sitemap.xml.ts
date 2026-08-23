import { ARTICLES, PROJECTS } from '../../src/data/portfolio'

export default defineEventHandler(() => {
  const urls = ['/', '/tentang', '/proyek', '/artikel', '/kontak', ...PROJECTS.map(project => `/proyek/${project.slug}`), ...ARTICLES.map(article => `/artikel/${article.slug}`)]
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(path => `<url><loc>https://aryadwip.com${path}</loc></url>`).join('')}</urlset>`
})
