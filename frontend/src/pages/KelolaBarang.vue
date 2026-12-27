<script setup>
import { ref } from 'vue';
import api, { pesanError } from '../api';
import { useData } from '../useData';
import StatusData from '../components/StatusData.vue';
import ModalBox from '../components/ModalBox.vue';

const { data: barang, loading, error, muat } = useData('/items');
const { data: kategori } = useData('/categories');

const form = ref(null); // null berarti jendela form sedang tertutup
const idDiubah = ref(null); // berisi id barang jika sedang mengubah
const salah = ref({});
const errorForm = ref('');
const pesan = ref('');
const errorAksi = ref('');
const menyimpan = ref(false);

const bukaForm = (b) => {
    salah.value = {};
    errorForm.value = '';
    idDiubah.value = b ? b.id : null;
    form.value = {
        nama: b?.nama || '',
        kodeBarang: b?.kodeBarang || '',
        deskripsi: b?.deskripsi || '',
        stok: b?.stok ?? 1,
        kondisi: b?.kondisi || 'Baik',
        categoryId: b?.categoryId || ''
    };
};

const periksa = () => {
    const f = form.value;
    const hasil = {};
    if (f.nama.length < 3) hasil.nama = 'Nama barang minimal 3 karakter';
    if (!f.kodeBarang) hasil.kodeBarang = 'Kode barang wajib diisi';
    if (!f.categoryId) hasil.categoryId = 'Kategori barang wajib dipilih';
    if (!Number.isInteger(f.stok) || f.stok < 0) hasil.stok = 'Stok harus bilangan bulat, minimal 0';
    salah.value = hasil;
    return Object.keys(hasil).length === 0;
};

const simpan = async () => {
    errorForm.value = '';
    if (!periksa()) return;

    menyimpan.value = true;
    try {
        const hasil = idDiubah.value
            ? await api.put(`/items/${idDiubah.value}`, form.value)
            : await api.post('/items', form.value);

        pesan.value = hasil.data.message;
        errorAksi.value = '';
        form.value = null;
        await muat();
    } catch (err) {
        errorForm.value = pesanError(err);
    } finally {
        menyimpan.value = false;
    }
};

const hapus = async (b) => {
    if (!confirm(`Hapus barang ${b.nama}?`)) return;

    pesan.value = '';
    errorAksi.value = '';
    try {
        const hasil = await api.delete(`/items/${b.id}`);
        pesan.value = hasil.data.message;
        await muat();
    } catch (err) {
        errorAksi.value = pesanError(err);
    }
};
</script>

<template>
    <div class="judul-halaman">
        <h1>Kelola barang</h1>
        <button class="tombol" @click="bukaForm()">Tambah barang</button>
    </div>
    <p v-if="pesan" class="info" role="status">{{ pesan }}</p>
    <p v-if="errorAksi" class="info info-error" role="alert">{{ errorAksi }}</p>

    <StatusData :loading="loading" :error="error" :kosong="barang?.length === 0" pesan-kosong="Belum ada barang." @ulangi="muat">
        <table class="tabel">
            <thead><tr><th>Kode</th><th>Nama barang</th><th>Kategori</th><th>Stok</th><th>Kondisi</th><th>Aksi</th></tr></thead>
            <tbody>
                <tr v-for="b in barang" :key="b.id">
                    <td data-label="Kode"><span class="kode">{{ b.kodeBarang }}</span></td>
                    <td data-label="Nama barang">{{ b.nama }}</td>
                    <td data-label="Kategori">{{ b.category.nama }}</td>
                    <td data-label="Stok">{{ b.stok }}</td>
                    <td data-label="Kondisi">{{ b.kondisi }}</td>
                    <td data-label="Aksi" class="aksi">
                        <button class="tombol tombol-garis" @click="bukaForm(b)">Ubah</button>
                        <button class="tombol tombol-bahaya" @click="hapus(b)">Hapus</button>
                    </td>
                </tr>
            </tbody>
        </table>
    </StatusData>

    <ModalBox v-if="form" :judul="idDiubah ? 'Ubah barang' : 'Tambah barang'" @tutup="form = null">
        <form novalidate @submit.prevent="simpan">
            <p v-if="errorForm" class="info info-error" role="alert">{{ errorForm }}</p>
            <label>
                Nama barang
                <input v-model.trim="form.nama" maxlength="100" :aria-invalid="Boolean(salah.nama)">
                <small v-if="salah.nama">{{ salah.nama }}</small>
            </label>
            <div class="dua-kolom">
                <label>
                    Kode barang
                    <input v-model.trim="form.kodeBarang" maxlength="50" :aria-invalid="Boolean(salah.kodeBarang)">
                    <small v-if="salah.kodeBarang">{{ salah.kodeBarang }}</small>
                </label>
                <label>
                    Kategori
                    <select v-model="form.categoryId" :aria-invalid="Boolean(salah.categoryId)">
                        <option value="" disabled>Pilih kategori</option>
                        <option v-for="k in kategori" :key="k.id" :value="k.id">{{ k.nama }}</option>
                    </select>
                    <small v-if="salah.categoryId">{{ salah.categoryId }}</small>
                </label>
                <label>
                    Stok tersedia
                    <input v-model.number="form.stok" type="number" min="0" :aria-invalid="Boolean(salah.stok)">
                    <small v-if="salah.stok">{{ salah.stok }}</small>
                </label>
                <label>
                    Kondisi
                    <select v-model="form.kondisi">
                        <option>Baik</option>
                        <option>Perlu Perbaikan</option>
                    </select>
                </label>
            </div>
            <label>Deskripsi <textarea v-model.trim="form.deskripsi" rows="2" maxlength="190"></textarea></label>
            <div class="aksi-bawah">
                <button type="button" class="tombol tombol-garis" @click="form = null">Batal</button>
                <button class="tombol" :disabled="menyimpan">Simpan</button>
            </div>
        </form>
    </ModalBox>
</template>
