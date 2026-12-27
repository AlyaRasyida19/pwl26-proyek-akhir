<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { auth, hapusLogin, halamanUtama } from './auth';

const route = useRoute();
const router = useRouter();
const menuTerbuka = ref(false);

const menuPeminjam = [
    { ke: '/dashboard', nama: 'Dashboard' },
    { ke: '/barang', nama: 'Daftar Barang' },
    { ke: '/pinjam', nama: 'Ajukan Peminjaman' },
    { ke: '/riwayat', nama: 'Riwayat' }
];

const menuAdmin = [
    { ke: '/admin', nama: 'Dashboard' },
    { ke: '/admin/pengajuan', nama: 'Pengajuan' },
    { ke: '/admin/pengembalian', nama: 'Pengembalian' },
    { ke: '/admin/barang', nama: 'Barang' },
    { ke: '/admin/kategori', nama: 'Kategori' },
    { ke: '/admin/pengguna', nama: 'Pengguna' }
];

const menu = computed(() => (auth.user?.role === 'ADMIN' ? menuAdmin : menuPeminjam));

// Halaman dalam memakai menu samping, halaman umum tidak
const halamanDalam = computed(() => Boolean(route.meta.role || route.meta.login));

// Menu di layar HP ditutup setiap kali pindah halaman
watch(() => route.path, () => { menuTerbuka.value = false; });

const keluar = () => {
    hapusLogin();
    router.push('/login');
};
</script>

<template>
    <div v-if="halamanDalam" class="kerangka">
        <aside class="samping">
            <div class="samping-atas">
                <RouterLink :to="halamanUtama()" class="logo">SIPRA</RouterLink>
                <button class="tombol-menu" :aria-expanded="menuTerbuka" @click="menuTerbuka = !menuTerbuka">
                    {{ menuTerbuka ? 'Tutup' : 'Menu' }}
                </button>
            </div>
            <div class="samping-isi" :class="{ terbuka: menuTerbuka }">
                <nav aria-label="Menu utama">
                    <RouterLink v-for="m in menu" :key="m.ke" :to="m.ke">{{ m.nama }}</RouterLink>
                </nav>
                <div class="akun">
                    <strong>{{ auth.user?.nama }}</strong>
                    <span>{{ auth.user?.role === 'ADMIN' ? 'Admin' : 'Peminjam' }}</span>
                    <button class="tombol-keluar" @click="keluar">Keluar</button>
                </div>
            </div>
        </aside>
        <main class="isi">
            <RouterView />
        </main>
    </div>

    <RouterView v-else />
</template>
