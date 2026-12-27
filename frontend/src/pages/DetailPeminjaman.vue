<script setup>
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import api, { pesanError } from '../api';
import { auth } from '../auth';
import { useData } from '../useData';
import { formatTanggal } from '../format';
import StatusData from '../components/StatusData.vue';
import StatusBadge from '../components/StatusBadge.vue';

const route = useRoute();
const { data: p, loading, error, muat } = useData(`/borrowings/${route.params.id}`);

const errorAksi = ref('');
const memproses = ref(false);

// Urutan status untuk garis perjalanan peminjaman
const urutan = ['MENUNGGU', 'DISETUJUI', 'DIPINJAM', 'MENUNGGU_PENGEMBALIAN', 'SELESAI'];
const namaLangkah = ['Diajukan', 'Disetujui', 'Dipinjam', 'Diperiksa', 'Selesai'];
const posisi = computed(() => urutan.indexOf(p.value.status));

const ajukanPengembalian = async () => {
    if (!confirm('Ajukan pengembalian semua barang di peminjaman ini?')) return;

    errorAksi.value = '';
    memproses.value = true;
    try {
        await api.patch(`/borrowings/${p.value.id}/ajukan-pengembalian`);
        await muat();
    } catch (err) {
        errorAksi.value = pesanError(err);
    } finally {
        memproses.value = false;
    }
};
</script>

<template>
    <StatusData :loading="loading" :error="error" @ulangi="muat">
        <div class="judul-halaman">
            <div>
                <h1>Rincian peminjaman</h1>
                <span class="kode">{{ p.kodePeminjaman }}</span>
            </div>
            <div><StatusBadge :peminjaman="p" /></div>
        </div>

        <ol v-if="p.status !== 'DITOLAK'" class="perjalanan">
            <li
                v-for="(nama, i) in namaLangkah"
                :key="nama"
                :class="{ lewat: i <= posisi }"
                :aria-current="i === posisi ? 'step' : undefined"
            >{{ nama }}</li>
        </ol>
        <p v-else class="info info-error">Alasan penolakan: {{ p.alasanPenolakan }}</p>
        <p v-if="errorAksi" class="info info-error" role="alert">{{ errorAksi }}</p>

        <section class="kartu">
            <dl class="rincian">
                <div><dt>Peminjam</dt><dd>{{ p.user.nama }}<br><span class="redup">{{ p.user.email }}</span></dd></div>
                <div><dt>Tanggal pinjam</dt><dd>{{ formatTanggal(p.tanggalPinjam) }}</dd></div>
                <div><dt>Rencana kembali</dt><dd>{{ formatTanggal(p.tanggalKembali) }}</dd></div>
                <div><dt>Tujuan</dt><dd>{{ p.tujuan }}</dd></div>
            </dl>
        </section>

        <h2>Barang</h2>
        <table class="tabel">
            <thead>
                <tr>
                    <th>Kode</th><th>Nama barang</th><th>Jumlah</th>
                    <template v-if="p.returns"><th>Kembali baik</th><th>Rusak atau hilang</th></template>
                </tr>
            </thead>
            <tbody>
                <tr v-for="d in p.details" :key="d.id">
                    <td data-label="Kode"><span class="kode">{{ d.item.kodeBarang }}</span></td>
                    <td data-label="Nama barang">{{ d.item.nama }}</td>
                    <td data-label="Jumlah">{{ d.jumlah }}</td>
                    <template v-if="p.returns">
                        <td data-label="Kembali baik">{{ d.jumlahBaik }}</td>
                        <td data-label="Rusak atau hilang">{{ d.jumlahRusak }}</td>
                    </template>
                </tr>
            </tbody>
        </table>

        <template v-if="p.returns">
            <h2>Pengembalian</h2>
            <section class="kartu">
                <dl class="rincian">
                    <div><dt>Tanggal dikonfirmasi</dt><dd>{{ formatTanggal(p.returns.tanggalKembali) }}</dd></div>
                    <div><dt>Kondisi</dt><dd>{{ p.returns.kondisiBarang }}</dd></div>
                    <div><dt>Catatan</dt><dd>{{ p.returns.catatan || 'Tidak ada catatan' }}</dd></div>
                </dl>
            </section>
        </template>

        <div v-if="p.status === 'DIPINJAM' && auth.user?.role === 'PEMINJAM'" class="aksi-bawah">
            <button class="tombol" :disabled="memproses" @click="ajukanPengembalian">Ajukan pengembalian</button>
        </div>
    </StatusData>
</template>
