<script setup>
import { ref } from 'vue';
import api, { pesanError } from '../api';
import { useData } from '../useData';
import StatusData from '../components/StatusData.vue';
import ModalBox from '../components/ModalBox.vue';

const { data: kategori, loading, error, muat } = useData('/categories');

const form = ref(null); // null berarti jendela form sedang tertutup
const salah = ref('');
const pesan = ref('');
const errorAksi = ref('');
const menyimpan = ref(false);

const bukaForm = (k) => {
    salah.value = '';
    form.value = k ? { id: k.id, nama: k.nama } : { nama: '' };
};

const simpan = async () => {
    if (form.value.nama.length < 3) {
        salah.value = 'Nama kategori minimal 3 karakter';
        return;
    }

    menyimpan.value = true;
    try {
        const { id, nama } = form.value;
        // Jika ada id berarti mengubah, jika tidak berarti menambah
        const hasil = id
            ? await api.put(`/categories/${id}`, { nama })
            : await api.post('/categories', { nama });

        pesan.value = hasil.data.message;
        errorAksi.value = '';
        form.value = null;
        await muat();
    } catch (err) {
        salah.value = pesanError(err);
    } finally {
        menyimpan.value = false;
    }
};

const hapus = async (k) => {
    if (!confirm(`Hapus kategori ${k.nama}?`)) return;

    pesan.value = '';
    errorAksi.value = '';
    try {
        const hasil = await api.delete(`/categories/${k.id}`);
        pesan.value = hasil.data.message;
        await muat();
    } catch (err) {
        errorAksi.value = pesanError(err);
    }
};
</script>

<template>
    <div class="judul-halaman">
        <h1>Kelola kategori</h1>
        <button class="tombol" @click="bukaForm()">Tambah kategori</button>
    </div>
    <p v-if="pesan" class="info" role="status">{{ pesan }}</p>
    <p v-if="errorAksi" class="info info-error" role="alert">{{ errorAksi }}</p>

    <StatusData :loading="loading" :error="error" :kosong="kategori?.length === 0" pesan-kosong="Belum ada kategori." @ulangi="muat">
        <table class="tabel">
            <thead><tr><th>Nama kategori</th><th>Jumlah jenis barang</th><th>Aksi</th></tr></thead>
            <tbody>
                <tr v-for="k in kategori" :key="k.id">
                    <td data-label="Nama kategori">{{ k.nama }}</td>
                    <td data-label="Jumlah jenis barang">{{ k._count.items }}</td>
                    <td data-label="Aksi" class="aksi">
                        <button class="tombol tombol-garis" @click="bukaForm(k)">Ubah</button>
                        <button class="tombol tombol-bahaya" @click="hapus(k)">Hapus</button>
                    </td>
                </tr>
            </tbody>
        </table>
    </StatusData>

    <ModalBox v-if="form" :judul="form.id ? 'Ubah kategori' : 'Tambah kategori'" @tutup="form = null">
        <form novalidate @submit.prevent="simpan">
            <label>
                Nama kategori
                <input v-model.trim="form.nama" maxlength="50" :aria-invalid="Boolean(salah)">
                <small v-if="salah" role="alert">{{ salah }}</small>
            </label>
            <div class="aksi-bawah">
                <button type="button" class="tombol tombol-garis" @click="form = null">Batal</button>
                <button class="tombol" :disabled="menyimpan">Simpan</button>
            </div>
        </form>
    </ModalBox>
</template>
