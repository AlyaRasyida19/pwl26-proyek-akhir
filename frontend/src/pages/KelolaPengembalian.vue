<script setup>
import { computed, ref } from 'vue';
import api, { pesanError } from '../api';
import { useData } from '../useData';
import { formatTanggal, ringkasBarang } from '../format';
import StatusData from '../components/StatusData.vue';
import ModalBox from '../components/ModalBox.vue';

const { data: peminjaman, loading, error, muat } = useData('/borrowings');
const { data: riwayat, loading: loadingRiwayat, error: errorRiwayat, muat: muatRiwayat } = useData('/returns');

const menunggu = computed(() => {
    return (peminjaman.value || []).filter((p) => p.status === 'MENUNGGU_PENGEMBALIAN');
});

const form = ref(null); // null berarti jendela pemeriksaan sedang tertutup
const errorForm = ref('');
const pesan = ref('');
const menyimpan = ref(false);

const bukaForm = (p) => {
    errorForm.value = '';
    form.value = {
        borrowingId: p.id,
        catatan: '',
        // Awalnya semua barang dianggap kembali dalam keadaan baik
        barang: p.details.map((d) => ({
            id: d.id,
            nama: d.item.nama,
            jumlah: d.jumlah,
            jumlahRusak: 0
        }))
    };
};

const simpan = async () => {
    const adaSalah = form.value.barang.some((b) => {
        return !Number.isInteger(b.jumlahRusak) || b.jumlahRusak < 0 || b.jumlahRusak > b.jumlah;
    });
    if (adaSalah) {
        errorForm.value = 'Jumlah rusak harus antara 0 dan jumlah yang dipinjam';
        return;
    }

    menyimpan.value = true;
    try {
        const hasil = await api.post('/returns', {
            borrowingId: form.value.borrowingId,
            catatan: form.value.catatan,
            details: form.value.barang.map((b) => ({
                id: b.id,
                jumlahBaik: b.jumlah - b.jumlahRusak,
                jumlahRusak: b.jumlahRusak
            }))
        });
        pesan.value = hasil.data.message;
        form.value = null;
        await muat();
        await muatRiwayat();
    } catch (err) {
        errorForm.value = pesanError(err);
    } finally {
        menyimpan.value = false;
    }
};
</script>

<template>
    <div class="judul-halaman"><h1>Kelola pengembalian</h1></div>
    <p v-if="pesan" class="info" role="status">{{ pesan }}</p>

    <h2>Perlu diperiksa</h2>
    <StatusData :loading="loading" :error="error" :kosong="menunggu.length === 0" pesan-kosong="Tidak ada barang yang perlu diperiksa." @ulangi="muat">
        <ul class="daftar">
            <li v-for="p in menunggu" :key="p.id">
                <div>
                    <strong>{{ p.user.nama }}</strong>
                    <span class="redup">{{ ringkasBarang(p.details) }}</span>
                </div>
                <button class="tombol" @click="bukaForm(p)">Periksa barang</button>
            </li>
        </ul>
    </StatusData>

    <h2>Riwayat pengembalian</h2>
    <StatusData :loading="loadingRiwayat" :error="errorRiwayat" :kosong="riwayat?.length === 0" pesan-kosong="Belum ada pengembalian." @ulangi="muatRiwayat">
        <table class="tabel">
            <thead><tr><th>Kode</th><th>Peminjam</th><th>Dikonfirmasi</th><th>Kondisi</th><th>Catatan</th></tr></thead>
            <tbody>
                <tr v-for="r in riwayat" :key="r.id">
                    <td data-label="Kode"><RouterLink :to="`/peminjaman/${r.borrowingId}`" class="kode">{{ r.borrowing.kodePeminjaman }}</RouterLink></td>
                    <td data-label="Peminjam">{{ r.borrowing.user.nama }}</td>
                    <td data-label="Dikonfirmasi">{{ formatTanggal(r.tanggalKembali) }}</td>
                    <td data-label="Kondisi">{{ r.kondisiBarang }}</td>
                    <td data-label="Catatan">{{ r.catatan || 'Tidak ada' }}</td>
                </tr>
            </tbody>
        </table>
    </StatusData>

    <ModalBox v-if="form" judul="Periksa barang" @tutup="form = null">
        <form novalidate @submit.prevent="simpan">
            <p class="keterangan">Isi jumlah yang rusak atau hilang. Sisanya kembali ke stok.</p>
            <p v-if="errorForm" class="info info-error" role="alert">{{ errorForm }}</p>
            <label v-for="b in form.barang" :key="b.id">
                {{ b.nama }}, dipinjam {{ b.jumlah }}
                <input v-model.number="b.jumlahRusak" type="number" min="0" :max="b.jumlah">
            </label>
            <label>Catatan <textarea v-model.trim="form.catatan" rows="2" maxlength="190"></textarea></label>
            <div class="aksi-bawah">
                <button type="button" class="tombol tombol-garis" @click="form = null">Batal</button>
                <button class="tombol" :disabled="menyimpan">Konfirmasi pengembalian</button>
            </div>
        </form>
    </ModalBox>
</template>
