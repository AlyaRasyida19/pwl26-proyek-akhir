import { defineConfig } from '@playwright/test';

// Backend dan front end harus sudah berjalan sebelum pengujian dimulai
export default defineConfig({
    testDir: './e2e',
    timeout: 60000,
    use: { baseURL: 'http://localhost:5173' }
});
