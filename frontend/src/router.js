import { createRouter, createWebHistory } from 'vue-router';
import { auth, halamanUtama } from './auth';

// meta.role : halaman hanya untuk role tersebut
// meta.login: halaman untuk semua pengguna yang sudah login
// meta.tamu : halaman hanya untuk yang belum login
const routes = [
    { path: '/', component: () => import('./pages/Beranda.vue'), meta: { judul: 'Beranda' } },
    { path: '/login', component: () => import('./pages/Login.vue'), meta: { judul: 'Masuk', tamu: true } },
    { path: '/registrasi', component: () => import('./pages/Registrasi.vue'), meta: { judul: 'Daftar Akun', tamu: true } },

    { path: '/dashboard', component: () => import('./pages/DashboardPeminjam.vue'), meta: { judul: 'Dashboard', role: 'PEMINJAM' } },
    { path: '/barang', component: () => import('./pages/DaftarBarang.vue'), meta: { judul: 'Daftar Barang', role: 'PEMINJAM' } },
    { path: '/pinjam', component: () => import('./pages/FormPeminjaman.vue'), meta: { judul: 'Ajukan Peminjaman', role: 'PEMINJAM' } },
    { path: '/riwayat', component: () => import('./pages/RiwayatPeminjaman.vue'), meta: { judul: 'Riwayat Peminjaman', role: 'PEMINJAM' } },

    { path: '/peminjaman/:id', component: () => import('./pages/DetailPeminjaman.vue'), meta: { judul: 'Rincian Peminjaman', login: true } },

    { path: '/admin', component: () => import('./pages/DashboardAdmin.vue'), meta: { judul: 'Dashboard Admin', role: 'ADMIN' } },
    { path: '/admin/kategori', component: () => import('./pages/KelolaKategori.vue'), meta: { judul: 'Kelola Kategori', role: 'ADMIN' } },
    { path: '/admin/barang', component: () => import('./pages/KelolaBarang.vue'), meta: { judul: 'Kelola Barang', role: 'ADMIN' } },
    { path: '/admin/pengajuan', component: () => import('./pages/KelolaPengajuan.vue'), meta: { judul: 'Kelola Pengajuan', role: 'ADMIN' } },
    { path: '/admin/pengembalian', component: () => import('./pages/KelolaPengembalian.vue'), meta: { judul: 'Kelola Pengembalian', role: 'ADMIN' } },
    { path: '/admin/pengguna', component: () => import('./pages/KelolaPengguna.vue'), meta: { judul: 'Kelola Pengguna', role: 'ADMIN' } },

    { path: '/:semua(.*)*', component: () => import('./pages/TidakDitemukan.vue'), meta: { judul: 'Halaman Tidak Ditemukan' } }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior: () => ({ top: 0 })
});

// Pemeriksaan sebelum halaman dibuka
router.beforeEach((to) => {
    const sudahLogin = Boolean(auth.token);

    if ((to.meta.role || to.meta.login) && !sudahLogin) {
        return '/login';
    }
    if (to.meta.role && to.meta.role !== auth.user.role) {
        return halamanUtama();
    }
    if (to.meta.tamu && sudahLogin) {
        return halamanUtama();
    }
});

router.afterEach((to) => {
    document.title = `${to.meta.judul} | SIPRA`;
});

export default router;
