<script setup>
import { useData } from '../useData';
import { formatTanggal, ringkasBarang } from '../format';
import StatusData from '../components/StatusData.vue';
import StatusBadge from '../components/StatusBadge.vue';

const { data: riwayat, loading, error, muat } = useData('/borrowings/saya');
</script>

<template>
    <div class="judul-halaman"><h1>Riwayat peminjaman</h1></div>

    <StatusData
        :loading="loading"
        :error="error"
        :kosong="riwayat?.length === 0"
        pesan-kosong="Kamu belum pernah meminjam barang."
        @ulangi="muat"
    >
        <table class="tabel">
            <thead>
                <tr><th>Kode</th><th>Barang</th><th>Pinjam</th><th>Kembali</th><th>Status</th><th>Aksi</th></tr>
            </thead>
            <tbody>
                <tr v-for="p in riwayat" :key="p.id">
                    <td data-label="Kode"><span class="kode">{{ p.kodePeminjaman }}</span></td>
                    <td data-label="Barang">{{ ringkasBarang(p.details) }}</td>
                    <td data-label="Pinjam">{{ formatTanggal(p.tanggalPinjam) }}</td>
                    <td data-label="Kembali">{{ formatTanggal(p.tanggalKembali) }}</td>
                    <td data-label="Status"><StatusBadge :peminjaman="p" /></td>
                    <td data-label="Aksi"><RouterLink :to="`/peminjaman/${p.id}`">Lihat rincian</RouterLink></td>
                </tr>
            </tbody>
        </table>
    </StatusData>
</template>
