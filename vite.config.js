import { defineConfig } from 'vite'

// 개발 서버에서는 원본을, 파일로 열 때는 모듈 로더가 필요 없는 번들을 사용한다.
export default defineConfig({
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  plugins: [{
    name: 'dev-entry',
    apply: 'serve',
    transformIndexHtml: {
      order: 'pre',
      handler: html => html.replace('defer src="js/app.js"', 'type="module" src="/src/main.tsx"')
    }
  }],
  build: {
    outDir: 'js',
    emptyOutDir: false,
    lib: { entry: 'src/main.tsx', name: 'Portfolio', formats: ['iife'], fileName: () => 'app.js' }
  }
})
