<script setup>
import { ref } from 'vue';
import api, { pesanError } from '../api';
import { auth } from '../auth';
import { useData } from '../useData';
import { formatTanggal } from '../format';
import StatusData from '../components/StatusData.vue';

const { data: pengguna, loading, error, muat } = useData('/users');

const pesan = ref('');
const errorAksi = ref('');

const ubahRole = async (u) => {
    const roleBaru = u.role === 'ADMIN' ? 'PEMINJAM' : 'ADMIN';
    if (!confirm(`Ubah role ${u.nama} menjadi ${roleBaru}?`)) return;

    pesan.value = '';
    errorAksi.value = '';
    try {
        const hasil = await api.patch(`/users/${u.id}/role`, { role: roleBaru });
        pesan.value = hasil.data.message;
        await muat();
    } catch (err) {
        errorAksi.value = pesanError(err);
    }
};

const hapus = async (u) => {
    if (!confirm(`Hapus pengguna ${u.nama}?`)) return;

    pesan.value = '';
    errorAksi.value = '';
    try {
        const hasil = await api.delete(`/users/${u.id}`);
        pesan.value = hasil.data.message;
        await muat();
    } catch (err) {
        errorAksi.value = pesanError(err);
    }
};
</script>

<template>
    <div class="judul-halaman"><h1>Kelola pengguna</h1></div>
    <p v-if="pesan" class="info" role="status">{{ pesan }}</p>
    <p v-if="errorAksi" class="info info-error" role="alert">{{ errorAksi }}</p>

    <StatusData :loading="loading" :error="error" :kosong="pengguna?.length === 0" @ulangi="muat">
        <table class="tabel">
            <thead><tr><th>Nama</th><th>Email</th><th>Role</th><th>Terdaftar</th><th>Peminjaman</th><th>Aksi</th></tr></thead>
            <tbody>
                <tr v-for="u in pengguna" :key="u.id">
                    <td data-label="Nama">{{ u.nama }}</td>
                    <td data-label="Email" class="email">{{ u.email }}</td>
                    <td data-label="Role">{{ u.role === 'ADMIN' ? 'Admin' : 'Peminjam' }}</td>
                    <td data-label="Terdaftar">{{ formatTanggal(u.createdAt) }}</td>
                    <td data-label="Peminjaman">{{ u._count.borrowings }}</td>
                    <td data-label="Aksi" class="aksi">
                        <span v-if="u.id === auth.user?.id" class="redup">Akun ini</span>
                        <template v-else>
                            <button class="tombol tombol-garis" @click="ubahRole(u)">
                                Jadikan {{ u.role === 'ADMIN' ? 'peminjam' : 'admin' }}
                            </button>
                            <button class="tombol tombol-bahaya" @click="hapus(u)">Hapus</button>
                        </template>
                    </td>
                </tr>
            </tbody>
        </table>
    </StatusData>
</template>
