<script setup>
// Menampilkan keadaan loading, error, atau kosong.
// Jika datanya ada, isi halaman (slot) yang ditampilkan.
defineProps({
    loading: Boolean,
    error: String,
    kosong: Boolean,
    pesanKosong: { type: String, default: 'Belum ada data.' }
});
defineEmits(['ulangi']);
</script>

<template>
    <p v-if="loading" class="keadaan" role="status">Memuat data...</p>
    <div v-else-if="error" class="keadaan keadaan-error" role="alert">
        <p>{{ error }}</p>
        <button class="tombol tombol-garis" @click="$emit('ulangi')">Coba lagi</button>
    </div>
    <p v-else-if="kosong" class="keadaan">{{ pesanKosong }}</p>
    <slot v-else />
</template>
