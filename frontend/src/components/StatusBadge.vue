<script setup>
import { namaStatus, terlambat } from '../format';

defineProps({ peminjaman: { type: Object, required: true } });
</script>

<template>
    <span class="badge" :class="'badge-' + peminjaman.status">{{ namaStatus[peminjaman.status] }}</span>
    <span v-if="terlambat(peminjaman)" class="badge badge-DITOLAK">Terlambat</span>
</template>
