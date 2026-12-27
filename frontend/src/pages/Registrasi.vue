<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import api, { pesanError } from '../api';

const router = useRouter();

const form = reactive({ nama: '', email: '', password: '', ulangi: '' });
const salah = ref({});
const error = ref('');
const mengirim = ref(false);

// Aturannya sama dengan aturan Joi di backend
const periksa = () => {
    const hasil = {};
    if (form.nama.length < 3) hasil.nama = 'Nama minimal 3 karakter';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) hasil.email = 'Format email tidak valid';
    if (form.password.length < 8) hasil.password = 'Password minimal 8 karakter';
    if (form.ulangi !== form.password) hasil.ulangi = 'Password tidak sama';
    salah.value = hasil;
    return Object.keys(hasil).length === 0;
};

const daftar = async () => {
    error.value = '';
    if (!periksa()) return;

    mengirim.value = true;
    try {
        await api.post('/auth/register', {
            nama: form.nama,
            email: form.email,
            password: form.password
        });
        router.push('/login?baru=1');
    } catch (err) {
        error.value = pesanError(err);
    } finally {
        mengirim.value = false;
    }
};
</script>

<template>
    <main class="halaman-akun">
        <RouterLink to="/" class="logo">SIPRA</RouterLink>
        <form class="kartu" novalidate @submit.prevent="daftar">
            <h1>Daftar akun</h1>
            <p class="keterangan">Untuk mahasiswa dan dosen yang ingin meminjam barang.</p>
            <p v-if="error" class="info info-error" role="alert">{{ error }}</p>

            <label>
                Nama lengkap
                <input v-model.trim="form.nama" autocomplete="name" :aria-invalid="Boolean(salah.nama)">
                <small v-if="salah.nama">{{ salah.nama }}</small>
            </label>
            <label>
                Email
                <input v-model.trim="form.email" type="email" autocomplete="email" :aria-invalid="Boolean(salah.email)">
                <small v-if="salah.email">{{ salah.email }}</small>
            </label>
            <label>
                Password
                <input v-model="form.password" type="password" autocomplete="new-password" :aria-invalid="Boolean(salah.password)">
                <small v-if="salah.password">{{ salah.password }}</small>
            </label>
            <label>
                Ulangi password
                <input v-model="form.ulangi" type="password" autocomplete="new-password" :aria-invalid="Boolean(salah.ulangi)">
                <small v-if="salah.ulangi">{{ salah.ulangi }}</small>
            </label>

            <button class="tombol" :disabled="mengirim">{{ mengirim ? 'Memproses...' : 'Daftar' }}</button>
            <p class="bawah-form">Sudah punya akun? <RouterLink to="/login">Masuk</RouterLink></p>
        </form>
    </main>
</template>
