<script setup>
// Jendela kecil di atas halaman, memakai elemen dialog bawaan browser
import { onMounted, ref } from 'vue';

defineProps({ judul: { type: String, required: true } });
defineEmits(['tutup']);

const dialog = ref(null);
onMounted(() => dialog.value.showModal());
</script>

<template>
    <dialog ref="dialog" class="modal" :aria-label="judul" @cancel.prevent="$emit('tutup')">
        <h2>{{ judul }}</h2>
        <slot />
    </dialog>
</template>
