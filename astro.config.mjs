import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const priorityMap = {
  'https://www.filmarkstu.com/': 1.0,
  'https://www.filmarkstu.com/concert': 0.9,
  'https://www.filmarkstu.com/video': 0.9,
  'https://www.filmarkstu.com/photography': 0.85,
  'https://www.filmarkstu.com/equipment': 0.8,
  'https://www.filmarkstu.com/about': 0.8,
  'https://www.filmarkstu.com/contact': 0.85,
};

export default defineConfig({
  site: 'https://www.filmarkstu.com',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404'),
      serialize(item) {
        return {
          ...item,
          lastmod: new Date().toISOString().split('T')[0],
          changefreq: item.url === 'https://www.filmarkstu.com/' ? 'weekly' : 'monthly',
          priority: priorityMap[item.url] ?? 0.7,
        };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
