import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const pagesDir = resolve(__dirname, 'pages')

export default defineConfig({
  build: {
    target: 'es2018',
    rollupOptions: {
      input: {
        main: resolve(pagesDir, 'index.html'),
        deepDive: resolve(pagesDir, 'deep-dive.html'),
        module1: resolve(pagesDir, 'module-1.html'),
        module2: resolve(pagesDir, 'module-2.html'),
        module3: resolve(pagesDir, 'module-3.html'),
        module4: resolve(pagesDir, 'module-4.html'),
        module5: resolve(pagesDir, 'module-5.html'),
        module6: resolve(pagesDir, 'module-6.html'),
        module7: resolve(pagesDir, 'module-7.html'),
        module8: resolve(pagesDir, 'module-8.html'),
        module9: resolve(pagesDir, 'module-9.html'),
        module10: resolve(pagesDir, 'module-10.html'),
        practiceExercises: resolve(pagesDir, 'practice-exercises.html'),
        flowPlayground: resolve(pagesDir, 'flow-playground.html'),
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5600,
    strictPort: true,
  },
})
