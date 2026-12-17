import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // 部署在 <user>.github.io 根路径时用 '/'；
  // 如果以后放到子路径仓库，构建时设置 VITE_BASE=/repo-name/
  base: process.env.VITE_BASE ?? '/',
  plugins: [
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ],
})
