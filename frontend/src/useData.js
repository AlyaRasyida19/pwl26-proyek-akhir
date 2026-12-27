// Mengambil data dari API sekaligus mencatat keadaan loading dan error.
// Dipakai di semua halaman yang menampilkan data.
import { ref, onMounted } from 'vue';
import api, { pesanError } from './api';

export const useData = (alamat) => {
    const data = ref(null);
    const loading = ref(true);
    const error = ref('');

    const muat = async () => {
        error.value = '';
        try {
            const hasil = await api.get(alamat);
            data.value = hasil.data.data;
        } catch (err) {
            error.value = pesanError(err);
        } finally {
            loading.value = false;
        }
    };

    // Data diambil saat halaman dibuka
    onMounted(muat);

    return { data, loading, error, muat };
};
