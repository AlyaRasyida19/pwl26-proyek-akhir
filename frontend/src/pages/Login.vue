<script setup>
import { reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api, { pesanError } from '../api';
import { simpanLogin, halamanUtama } from '../auth';

const route = useRoute();
const router = useRouter();

const form = reactive({ email: '', password: '' });
const salah = ref({});
const error = ref('');
const mengirim = ref(false);

// Memeriksa isian sebelum dikirim ke backend
const periksa = () => {
    const hasil = {};
    if (!form.email) hasil.email = 'Email wajib diisi';
    if (!form.password) hasil.password = 'Password wajib diisi';
    salah.value = hasil;
    return Object.keys(hasil).length === 0;
};

const masuk = async () => {
    error.value = '';
    if (!periksa()) return;

    mengirim.value = true;
    try {
        const hasil = await api.post('/auth/login', form);
        simpanLogin(hasil.data.data.user, hasil.data.data.token);
        router.push(halamanUtama());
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
        <form class="kartu" novalidate @submit.prevent="masuk">
            <h1>Masuk</h1>
            <p v-if="route.query.baru" class="info" role="status">Akun berhasil dibuat. Silakan masuk.</p>
            <p v-if="error" class="info info-error" role="alert">{{ error }}</p>

            <label>
                Email
                <input v-model.trim="form.email" type="email" autocomplete="email" :aria-invalid="Boolean(salah.email)">
                <small v-if="salah.email">{{ salah.email }}</small>
            </label>
            <label>
                Password
                <input v-model="form.password" type="password" autocomplete="current-password" :aria-invalid="Boolean(salah.password)">
                <small v-if="salah.password">{{ salah.password }}</small>
            </label>

            <button class="tombol" :disabled="mengirim">{{ mengirim ? 'Memproses...' : 'Masuk' }}</button>
            <p class="bawah-form">Belum punya akun? <RouterLink to="/registrasi">Daftar</RouterLink></p>
        </form>
    </main>
</template>
