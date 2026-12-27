// Menyimpan data login. Disimpan juga di localStorage supaya
// pengguna tidak perlu login ulang saat halaman dimuat ulang.
import { reactive } from 'vue';

const tersimpan = localStorage.getItem('sipra_login');

export const auth = reactive(
    tersimpan ? JSON.parse(tersimpan) : { user: null, token: null }
);

export const simpanLogin = (user, token) => {
    auth.user = user;
    auth.token = token;
    localStorage.setItem('sipra_login', JSON.stringify({ user, token }));
};

export const hapusLogin = () => {
    auth.user = null;
    auth.token = null;
    localStorage.removeItem('sipra_login');
};

// Halaman dashboard sesuai role
export const halamanUtama = () => {
    return auth.user?.role === 'ADMIN' ? '/admin' : '/dashboard';
};
