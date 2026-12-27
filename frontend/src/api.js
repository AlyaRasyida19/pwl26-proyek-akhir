// Satu tempat untuk semua komunikasi dengan backend
import axios from 'axios';
import { auth, hapusLogin } from './auth';
import router from './router';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000'
});

// Sebelum permintaan dikirim: token ditempelkan otomatis
api.interceptors.request.use((config) => {
    if (auth.token) {
        config.headers.Authorization = `Bearer ${auth.token}`;
    }
    return config;
});

// Setelah jawaban diterima: jika token sudah tidak berlaku, kembali ke login
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401 && auth.token) {
            hapusLogin();
            router.push('/login');
        }
        return Promise.reject(error);
    }
);

// Mengubah error menjadi kalimat yang bisa ditampilkan ke pengguna
export const pesanError = (error) => {
    if (!error.response) {
        return 'Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.';
    }
    const { message, errors } = error.response.data;
    return errors ? errors.join('. ') : message || 'Terjadi kesalahan';
};

export default api;
