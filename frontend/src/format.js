// Tanggal hari ini di Lombok (WITA), contoh hasil: 2026-12-24
export const hariIni = () => {
    return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Makassar' });
};

// Contoh hasil: 24 Des 2026
export const formatTanggal = (tanggal) => {
    return new Date(tanggal).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'Asia/Makassar'
    });
};

// Terlambat jika barang masih dipinjam dan tanggal kembalinya sudah lewat
export const terlambat = (peminjaman) => {
    return peminjaman.status === 'DIPINJAM'
        && peminjaman.tanggalKembali.slice(0, 10) < hariIni();
};

// Contoh hasil: 2 Proyektor, 1 LAN Tester
export const ringkasBarang = (details) => {
    return details.map((d) => `${d.jumlah} ${d.item.nama}`).join(', ');
};

// Tulisan untuk setiap status
export const namaStatus = {
    MENUNGGU: 'Menunggu persetujuan',
    DISETUJUI: 'Disetujui, siap diambil',
    DITOLAK: 'Ditolak',
    DIPINJAM: 'Dipinjam',
    MENUNGGU_PENGEMBALIAN: 'Menunggu pemeriksaan',
    SELESAI: 'Selesai'
};
