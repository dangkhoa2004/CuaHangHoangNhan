import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/CuaHangHoangNhan/' : '/',
  plugins: [vue(), tailwindcss()],
  ssr: { noExternal: ['@fortawesome/vue-fontawesome', '@fortawesome/fontawesome-svg-core', '@fortawesome/free-solid-svg-icons'] },
  server: { host: '0.0.0.0', port: 4321, strictPort: false },
});
