import tailwindcss from '@tailwindcss/vite'
import { PROJECTS, ARTICLES } from './src/data/portfolio'

export default defineNuxtConfig({
  srcDir: 'src/',
  ssr: true,
  css: ['~/assets/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      htmlAttrs: { lang: 'id', class: 'scroll-smooth' },
      link: [{ rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
      meta: [
        { name: 'theme-color', content: '#0a0a0c' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
    },
  },
  nitro: {
    prerender: {
      routes: [
        '/', '/tentang', '/proyek', '/artikel', '/kontak',
        ...PROJECTS.map(project => `/proyek/${project.slug}`),
        ...ARTICLES.map(article => `/artikel/${article.slug}`),
      ],
    },
  },
})
