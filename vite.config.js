import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [
    react({
      jsxRuntime: 'automatic',
    }),
    tailwindcss(),
  ],
  base: '/SIAkadApp/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@Utils': path.resolve(__dirname, './src/Utils'),
      '@Hooks': path.resolve(__dirname, './src/Utils/Hooks'),
    },
  },
})
