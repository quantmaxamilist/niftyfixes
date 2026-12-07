import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Every public page keeps its old WordPress path, so nothing needs remapping.
// These catch the WordPress extras that search engines may still hold.
const oldUrls = {
  '/our-work': '/portfolio',
  '/home': '/',
  '/feed': '/',
  '/comments/feed': '/',
  '/contact-us': '/about-us/contact-us',
  '/contact': '/about-us/contact-us',
};

export default defineConfig({
  site: 'https://www.niftyfixesnortheast.co.uk',
  trailingSlash: 'ignore',
  build: { format: 'file' },
  scopedStyleStrategy: 'class',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  redirects: oldUrls,
  integrations: [sitemap({ filter: (p) => !p.includes('/404') && !p.includes('/wow-') && !p.includes('/niftyops') })],
  server: { port: 4370 },
  devToolbar: { enabled: false },
  vite: { optimizeDeps: { include: ['gsap', 'gsap/ScrollTrigger', 'lenis'] } },
});
