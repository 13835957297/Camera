import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: './',  // 使用相对路径，兼容 Electron
  server: {
    host: '0.0.0.0',  // 监听所有网络接口
    port: 5173,       // 端口号
    cors: true        // 启用 CORS
  }
})
