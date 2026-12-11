import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Le site est servi à la racine du domaine (suzonalberty.com), en local comme en ligne
export default defineConfig({
  base: '/',
  plugins: [react()],
})
