<script setup>
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import api, { pesanError } from '../api';
import { useData } from '../useData';
import { formatTanggal, namaStatus, ringkasBarang } from '../format';
import StatusData from '../components/StatusData.vue';
import StatusBadge from '../components/StatusBadge.vue';
import ModalBox from '../components/ModalBox.vue';

const route = useRoute();
const { data: pengajuan, loading, error, muat } = useData('/borrowings');

// Awalnya hanya menampilkan pengajuan yang menunggu persetujuan
const status = ref(route.query.status || 'MENUNGGU');
const pesan = ref('');
const errorAksi = ref('');
const memproses = ref(false);

// Data untuk jendela penolakan
const ditolak = ref(null);
const alasan = ref('');
const salah = ref('');

const hasil = computed(() => {
    return (pengajuan.value || []).filter((p) => !status.value || p.status === status.value);
});

// Dipakai oleh tombol Setujui, Serahkan, dan Tolak
const proses = async (id, aksi, isi) => {
    pesan.value = '';
    errorAksi.value = '';
    memproses.value = true;
    try {
        const jawaban = await api.patch(`/borrowings/${id}/${aksi}`, isi);
        pesan.value = jawaban.data.message;
        await muat();
    } catch (err) {
        errorAksi.value = pesanError(err);
    } finally {
        memproses.value = false;
    }
};

const bukaPenolakan = (p) => {
    ditolak.value = p;
    alasan.value = '';
    salah.value = '';
};

const tolak = async () => {
    if (alasan.value.length < 5) {
        salah.value = 'Alasan penolakan minimal 5 karakter';
        return;
    }
    const id = ditolak.value.id;
    ditolak.value = null;
    await proses(id, 'tolak', { alasanPenolakan: alasan.value });
};
</script>

<template>
    <div class="judul-halaman"><h1>Kelola pengajuan</h1></div>
    <p v-if="pesan" class="info" role="status">{{ pesan }}</p>
    <p v-if="errorAksi" class="info info-error" role="alert">{{ errorAksi }}</p>

    <div class="saring">
        <label>
            Tampilkan status
            <select v-model="status">
                <option value="">Semua status</option>
                <option v-for="(nama, kode) in namaStatus" :key="kode" :value="kode">{{ nama }}</option>
            </select>
        </label>
    </div>

    <StatusData :loading="loading" :error="error" :kosong="hasil.length === 0" pesan-kosong="Tidak ada peminjaman dengan status ini." @ulangi="muat">
        <table class="tabel">
            <thead><tr><th>Kode</th><th>Peminjam</th><th>Barang</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
                <tr v-for="p in hasil" :key="p.id">
                    <td data-label="Kode"><RouterLink :to="`/peminjaman/${p.id}`" class="kode">{{ p.kodePeminjaman }}</RouterLink></td>
                    <td data-label="Peminjam">{{ p.user.nama }}</td>
                    <td data-label="Barang">{{ ringkasBarang(p.details) }}</td>
                    <td data-label="Tanggal">{{ formatTanggal(p.tanggalPinjam) }} sampai {{ formatTanggal(p.tanggalKembali) }}</td>
                    <td data-label="Status"><StatusBadge :peminjaman="p" /></td>
                    <td data-label="Aksi" class="aksi">
                        <template v-if="p.status === 'MENUNGGU'">
                            <button class="tombol" :disabled="memproses" @click="proses(p.id, 'setujui')">Setujui</button>
                            <button class="tombol tombol-bahaya" :disabled="memproses" @click="bukaPenolakan(p)">Tolak</button>
                        </template>
                        <button v-else-if="p.status === 'DISETUJUI'" class="tombol" :disabled="memproses" @click="proses(p.id, 'serahkan')">
                            Barang diserahkan
                        </button>
                        <RouterLink v-else :to="`/peminjaman/${p.id}`">Lihat rincian</RouterLink>
                    </td>
                </tr>
            </tbody>
        </table>
    </StatusData>

    <ModalBox v-if="ditolak" judul="Tolak pengajuan" @tutup="ditolak = null">
        <form novalidate @submit.prevent="tolak">
            <label>
                Alasan penolakan
                <textarea v-model.trim="alasan" rows="3" maxlength="190" :aria-invalid="Boolean(salah)"></textarea>
                <small v-if="salah" role="alert">{{ salah }}</small>
            </label>
            <div class="aksi-bawah">
                <button type="button" class="tombol tombol-garis" @click="ditolak = null">Batal</button>
                <button class="tombol tombol-bahaya">Tolak pengajuan</button>
            </div>
        </form>
    </ModalBox>
</template>
