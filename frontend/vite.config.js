import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
    plugins: [vue()],
    // Port dibuat tetap karena alamat ini didaftarkan di FRONTEND_URL backend
    server: { port: 5173, strictPort: true }
});
