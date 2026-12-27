<script setup>
import { computed, ref } from 'vue';
import { useData } from '../useData';
import StatusData from '../components/StatusData.vue';

const { data: barang, loading, error, muat } = useData('/items');
const { data: kategori } = useData('/categories');

const cari = ref('');
const kategoriDipilih = ref('');

// Barang yang cocok dengan pencarian dan kategori
const hasil = computed(() => {
    const kata = cari.value.toLowerCase();
    return (barang.value || []).filter((b) => {
        const cocokNama = (b.nama + b.kodeBarang).toLowerCase().includes(kata);
        const cocokKategori = !kategoriDipilih.value || b.categoryId === kategoriDipilih.value;
        return cocokNama && cocokKategori;
    });
});

const bisaDipinjam = (b) => b.stok > 0 && b.kondisi === 'Baik';
</script>

<template>
    <div class="judul-halaman"><h1>Daftar barang</h1></div>

    <div class="saring">
        <label>Cari barang <input v-model="cari" type="search" placeholder="Nama atau kode"></label>
        <label>
            Kategori
            <select v-model="kategoriDipilih">
                <option value="">Semua kategori</option>
                <option v-for="k in kategori" :key="k.id" :value="k.id">{{ k.nama }}</option>
            </select>
        </label>
    </div>

    <StatusData
        :loading="loading"
        :error="error"
        :kosong="hasil.length === 0"
        pesan-kosong="Tidak ada barang yang cocok."
        @ulangi="muat"
    >
        <ul class="kisi-barang">
            <li v-for="b in hasil" :key="b.id" class="kartu">
                <span class="kode">{{ b.kodeBarang }}</span>
                <h2>{{ b.nama }}</h2>
                <p class="redup">{{ b.deskripsi || 'Tanpa deskripsi' }}</p>
                <dl>
                    <div><dt>Kategori</dt><dd>{{ b.category.nama }}</dd></div>
                    <div><dt>Kondisi</dt><dd>{{ b.kondisi }}</dd></div>
                    <div><dt>Stok</dt><dd>{{ b.stok }}</dd></div>
                </dl>
                <RouterLink v-if="bisaDipinjam(b)" :to="`/pinjam?barang=${b.id}`" class="tombol tombol-garis">Pinjam</RouterLink>
                <span v-else class="tidak-tersedia">Tidak tersedia</span>
            </li>
        </ul>
    </StatusData>
</template>
