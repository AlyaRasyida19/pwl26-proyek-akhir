<script setup>
import { computed } from 'vue';
import { auth } from '../auth';
import { useData } from '../useData';
import { formatTanggal, ringkasBarang } from '../format';
import StatusData from '../components/StatusData.vue';
import StatusBadge from '../components/StatusBadge.vue';

const { data: ringkasan, loading, error, muat } = useData('/dashboard');
const { data: riwayat, loading: loadingRiwayat, error: errorRiwayat, muat: muatRiwayat } = useData('/borrowings/saya');

// Peminjaman yang belum selesai
const berjalan = computed(() => {
    return (riwayat.value || []).filter((p) => p.status !== 'SELESAI' && p.status !== 'DITOLAK');
});
</script>

<template>
    <div class="judul-halaman">
        <h1>Halo, {{ auth.user?.nama }}</h1>
        <RouterLink to="/pinjam" class="tombol">Ajukan peminjaman</RouterLink>
    </div>

    <StatusData :loading="loading" :error="error" @ulangi="muat">
        <dl class="angka">
            <div><dt>Menunggu persetujuan</dt><dd>{{ ringkasan.status.MENUNGGU }}</dd></div>
            <div><dt>Siap diambil</dt><dd>{{ ringkasan.status.DISETUJUI }}</dd></div>
            <div><dt>Sedang dipinjam</dt><dd>{{ ringkasan.status.DIPINJAM }}</dd></div>
            <div><dt>Selesai</dt><dd>{{ ringkasan.status.SELESAI }}</dd></div>
        </dl>
    </StatusData>

    <h2>Peminjaman berjalan</h2>
    <StatusData
        :loading="loadingRiwayat"
        :error="errorRiwayat"
        :kosong="berjalan.length === 0"
        pesan-kosong="Tidak ada peminjaman yang sedang berjalan."
        @ulangi="muatRiwayat"
    >
        <ul class="daftar">
            <li v-for="p in berjalan" :key="p.id">
                <div>
                    <RouterLink :to="`/peminjaman/${p.id}`"><strong>{{ ringkasBarang(p.details) }}</strong></RouterLink>
                    <span class="redup">Kembali paling lambat {{ formatTanggal(p.tanggalKembali) }}</span>
                </div>
                <div><StatusBadge :peminjaman="p" /></div>
            </li>
        </ul>
    </StatusData>
</template>
