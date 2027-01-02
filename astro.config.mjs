import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://abhajkhan.me',
  output: 'static',
  build: {
    format: 'file',
  },
  compressHTML: false,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
