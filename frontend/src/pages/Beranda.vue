<script setup>
import { auth, halamanUtama } from '../auth';

const langkah = [
    { judul: 'Pilih barang', isi: 'Lihat stok dan kondisi, lalu pilih satu atau beberapa barang sekaligus.' },
    { judul: 'Tunggu persetujuan', isi: 'Admin memeriksa pengajuan. Stok dikurangi saat pengajuan disetujui.' },
    { judul: 'Ambil dan kembalikan', isi: 'Admin memeriksa kondisi barang, lalu stok diperbarui.' }
];
</script>

<template>
    <header class="kepala-umum">
        <span class="logo">SIPRA</span>
        <nav aria-label="Menu utama">
            <RouterLink v-if="auth.token" :to="halamanUtama()" class="tombol">Buka dashboard</RouterLink>
            <template v-else>
                <RouterLink to="/login" class="tautan">Masuk</RouterLink>
                <RouterLink to="/registrasi" class="tombol">Daftar</RouterLink>
            </template>
        </nav>
    </header>

    <main>
        <section class="pembuka">
            <div>
                <h1>Pinjam barang lab tanpa buku catatan.</h1>
                <p>
                    SIPRA mencatat peminjaman dan pengembalian barang laboratorium
                    untuk mahasiswa dan dosen, dari pengajuan sampai barang kembali ke rak.
                </p>
                <RouterLink :to="auth.token ? halamanUtama() : '/registrasi'" class="tombol tombol-besar">
                    {{ auth.token ? 'Buka dashboard' : 'Mulai meminjam' }}
                </RouterLink>
            </div>

            <div class="slip" aria-label="Contoh slip peminjaman">
                <div class="slip-kepala"><span>Contoh slip</span><span class="badge badge-DIPINJAM">Dipinjam</span></div>
                <p class="slip-tujuan">Praktikum jaringan komputer</p>
                <ul>
                    <li><span class="kode">NET-001</span> Router MikroTik <b>2</b></li>
                    <li><span class="kode">ALT-001</span> Tang Crimping <b>3</b></li>
                    <li><span class="kode">ALT-002</span> LAN Tester <b>1</b></li>
                </ul>
                <p class="slip-catatan">Satu pengajuan, beberapa barang.</p>
            </div>
        </section>

        <section class="langkah">
            <h2>Alur peminjaman</h2>
            <ol>
                <li v-for="l in langkah" :key="l.judul">
                    <h3>{{ l.judul }}</h3>
                    <p>{{ l.isi }}</p>
                </li>
            </ol>
        </section>
    </main>

    <footer class="kaki">SIPRA, Sistem Informasi Peminjaman Barang Laboratorium</footer>
</template>
