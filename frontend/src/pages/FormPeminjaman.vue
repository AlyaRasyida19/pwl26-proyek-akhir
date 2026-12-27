<script setup>
import { computed, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api, { pesanError } from '../api';
import { useData } from '../useData';
import { hariIni } from '../format';
import StatusData from '../components/StatusData.vue';

const route = useRoute();
const router = useRouter();
const { data: barang, loading, error: errorBarang, muat } = useData('/items');

const form = reactive({
    tanggalPinjam: hariIni(),
    tanggalKembali: '',
    tujuan: '',
    // Setiap baris berisi satu jenis barang.
    // Jika dibuka dari Daftar Barang, barangnya langsung terpilih.
    items: [{ itemId: Number(route.query.barang) || '', jumlah: 1 }]
});

const salah = ref({});
const error = ref('');
const mengirim = ref(false);

const tersedia = computed(() => {
    return (barang.value || []).filter((b) => b.stok > 0 && b.kondisi === 'Baik');
});

const tambahBaris = () => form.items.push({ itemId: '', jumlah: 1 });
const hapusBaris = (nomor) => form.items.splice(nomor, 1);

// Barang yang sudah dipilih di baris lain tidak bisa dipilih lagi
const sudahDipilih = (id, baris) => form.items.some((i) => i !== baris && i.itemId === id);

const periksa = () => {
    const hasil = {};

    if (!form.tanggalPinjam) hasil.tanggalPinjam = 'Tanggal pinjam wajib diisi';
    else if (form.tanggalPinjam < hariIni()) hasil.tanggalPinjam = 'Tanggal pinjam tidak boleh sebelum hari ini';

    if (!form.tanggalKembali) hasil.tanggalKembali = 'Tanggal kembali wajib diisi';
    else if (form.tanggalKembali < form.tanggalPinjam) hasil.tanggalKembali = 'Tanggal kembali tidak boleh sebelum tanggal pinjam';

    if (form.tujuan.length < 5) hasil.tujuan = 'Tujuan minimal 5 karakter';

    form.items.forEach((baris, nomor) => {
        const pilihan = tersedia.value.find((b) => b.id === baris.itemId);
        if (!pilihan) hasil['barang' + nomor] = 'Pilih barang';
        else if (!Number.isInteger(baris.jumlah) || baris.jumlah < 1) hasil['barang' + nomor] = 'Jumlah minimal 1';
        else if (baris.jumlah > pilihan.stok) hasil['barang' + nomor] = `Stok hanya tersisa ${pilihan.stok}`;
    });

    salah.value = hasil;
    return Object.keys(hasil).length === 0;
};

const kirim = async () => {
    error.value = '';
    if (!periksa()) return;

    mengirim.value = true;
    try {
        const hasil = await api.post('/borrowings', form);
        router.push(`/peminjaman/${hasil.data.data.id}`);
    } catch (err) {
        error.value = pesanError(err);
    } finally {
        mengirim.value = false;
    }
};
</script>

<template>
    <div class="judul-halaman"><h1>Ajukan peminjaman</h1></div>

    <StatusData
        :loading="loading"
        :error="errorBarang"
        :kosong="tersedia.length === 0"
        pesan-kosong="Saat ini tidak ada barang yang bisa dipinjam."
        @ulangi="muat"
    >
        <form class="kartu form-lebar" novalidate @submit.prevent="kirim">
            <p v-if="error" class="info info-error" role="alert">{{ error }}</p>

            <fieldset>
                <legend>Barang yang dipinjam</legend>
                <div v-for="(baris, nomor) in form.items" :key="nomor" class="baris-barang">
                    <label>
                        Barang
                        <select v-model="baris.itemId" :aria-invalid="Boolean(salah['barang' + nomor])">
                            <option value="" disabled>Pilih barang</option>
                            <option v-for="b in tersedia" :key="b.id" :value="b.id" :disabled="sudahDipilih(b.id, baris)">
                                {{ b.nama }} (stok {{ b.stok }})
                            </option>
                        </select>
                        <small v-if="salah['barang' + nomor]">{{ salah['barang' + nomor] }}</small>
                    </label>
                    <label>Jumlah <input v-model.number="baris.jumlah" type="number" min="1"></label>
                    <button v-if="form.items.length > 1" type="button" class="tombol tombol-garis" @click="hapusBaris(nomor)">Hapus</button>
                </div>
                <button type="button" class="tombol tombol-garis" @click="tambahBaris">Tambah barang lain</button>
            </fieldset>

            <div class="dua-kolom">
                <label>
                    Tanggal pinjam
                    <input v-model="form.tanggalPinjam" type="date" :min="hariIni()" :aria-invalid="Boolean(salah.tanggalPinjam)">
                    <small v-if="salah.tanggalPinjam">{{ salah.tanggalPinjam }}</small>
                </label>
                <label>
                    Rencana kembali
                    <input v-model="form.tanggalKembali" type="date" :min="form.tanggalPinjam" :aria-invalid="Boolean(salah.tanggalKembali)">
                    <small v-if="salah.tanggalKembali">{{ salah.tanggalKembali }}</small>
                </label>
            </div>

            <label>
                Tujuan peminjaman
                <textarea v-model.trim="form.tujuan" rows="3" maxlength="190" :aria-invalid="Boolean(salah.tujuan)"></textarea>
                <small v-if="salah.tujuan">{{ salah.tujuan }}</small>
            </label>

            <button class="tombol" :disabled="mengirim">{{ mengirim ? 'Mengirim...' : 'Kirim pengajuan' }}</button>
        </form>
    </StatusData>
</template>
