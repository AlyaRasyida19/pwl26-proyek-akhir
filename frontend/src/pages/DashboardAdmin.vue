<script setup>
import { useData } from '../useData';
import StatusData from '../components/StatusData.vue';

const { data, loading, error, muat } = useData('/dashboard');
</script>

<template>
    <div class="judul-halaman"><h1>Dashboard admin</h1></div>

    <StatusData :loading="loading" :error="error" @ulangi="muat">
        <h2>Perlu ditindaklanjuti</h2>
        <div class="tugas">
            <RouterLink to="/admin/pengajuan" class="kartu">
                <b>{{ data.status.MENUNGGU }}</b> pengajuan menunggu persetujuan
            </RouterLink>
            <RouterLink to="/admin/pengajuan?status=DISETUJUI" class="kartu">
                <b>{{ data.status.DISETUJUI }}</b> barang siap diserahkan
            </RouterLink>
            <RouterLink to="/admin/pengembalian" class="kartu">
                <b>{{ data.status.MENUNGGU_PENGEMBALIAN }}</b> pengembalian perlu diperiksa
            </RouterLink>
        </div>

        <h2>Ringkasan</h2>
        <dl class="angka">
            <div><dt>Jenis barang</dt><dd>{{ data.totalBarang }}</dd></div>
            <div><dt>Kategori</dt><dd>{{ data.totalKategori }}</dd></div>
            <div><dt>Peminjam terdaftar</dt><dd>{{ data.totalPeminjam }}</dd></div>
            <div><dt>Sedang dipinjam</dt><dd>{{ data.status.DIPINJAM }}</dd></div>
        </dl>

        <h2>Stok menipis</h2>
        <p v-if="data.stokMenipis.length === 0" class="keadaan">Semua barang stoknya lebih dari 2.</p>
        <ul v-else class="daftar">
            <li v-for="b in data.stokMenipis" :key="b.id">
                <div><span class="kode">{{ b.kodeBarang }}</span> {{ b.nama }}</div>
                <strong>Sisa {{ b.stok }}</strong>
            </li>
        </ul>
    </StatusData>
</template>
