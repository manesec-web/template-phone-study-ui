import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages serves project sites under /<repo-name>/. Update this constant
// (plus index.html theme-color / title and src/config/app.js) when cloning.
const BASE = '/template-phone-study-ui/'

export default defineConfig({
  base: BASE,
  plugins: [vue()],
  build: {
    outDir: 'output',
    emptyOutDir: true,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
})
