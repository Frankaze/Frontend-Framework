import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
// No '@' alias: consuming products compile this source with their own Vite,
// where '@' points to the product's src. Use relative imports only.
export default defineConfig({
  plugins: [vue(), vueDevTools()],
})
