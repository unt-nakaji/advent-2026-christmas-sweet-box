import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // GitHub Pages のサブパス配信でも動くよう相対パスで出力する
  base: './',
  // 存在しないパスをトップへフォールバックさせず、静的ホスティングと同じ挙動にする
  appType: 'mpa',
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    rolldownOptions: {
      input: {
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        create: fileURLToPath(new URL('./create/index.html', import.meta.url)),
        calendar: fileURLToPath(new URL('./calendar/index.html', import.meta.url)),
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
