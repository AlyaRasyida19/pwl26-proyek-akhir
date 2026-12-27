const prisma = require('../config/prisma');

// Mengambil semua data pengembalian
const getAllReturns = async () => {
    return await prisma.return.findMany({
        include: {
            borrowing: {
                include: {
                    user: { select: { id: true, nama: true, email: true } },
                    details: { include: { item: true } }
                }
            }
        },
        orderBy: { id: 'desc' }
    });
};

// Mengonfirmasi pengembalian. Ada 4 tabel yang berubah sekaligus:
// borrowings, borrowing_details, items, dan returns (transaksi).
const confirmReturn = async (data) => {
    return await prisma.$transaction(async (tx) => {
        // 1. Status menjadi SELESAI, hanya jika sedang menunggu pemeriksaan
        const hasil = await tx.borrowing.updateMany({
            where: { id: data.borrowingId, status: 'MENUNGGU_PENGEMBALIAN' },
            data: { status: 'SELESAI' }
        });

        if (hasil.count === 0) {
            const error = new Error('Peminjaman ini tidak sedang menunggu pengembalian');
            error.statusCode = 409;
            throw error;
        }

        const details = await tx.borrowingDetail.findMany({
            where: { borrowingId: data.borrowingId },
            include: { item: true },
            orderBy: { itemId: 'asc' }
        });

        let totalRusak = 0;

        for (const detail of details) {
            // Mencari hasil pemeriksaan untuk barang ini
            const periksa = data.details.find((d) => d.id === detail.id);

            // Jumlah baik + rusak harus sama dengan jumlah yang dipinjam
            if (!periksa || periksa.jumlahBaik + periksa.jumlahRusak !== detail.jumlah) {
                const error = new Error(
                    `Jumlah baik dan rusak untuk ${detail.item.nama} harus berjumlah ${detail.jumlah}`
                );
                error.statusCode = 400;
                throw error;
            }

            // 2. Menyimpan hasil pemeriksaan barang
            await tx.borrowingDetail.update({
                where: { id: detail.id },
                data: {
                    jumlahBaik: periksa.jumlahBaik,
                    jumlahRusak: periksa.jumlahRusak
                }
            });

            // 3. Hanya barang yang baik yang kembali ke stok
            await tx.item.update({
                where: { id: detail.itemId },
                data: { stok: { increment: periksa.jumlahBaik } }
            });

            totalRusak = totalRusak + periksa.jumlahRusak;
        }

        // 4. Mencatat data pengembalian
        return await tx.return.create({
            data: {
                borrowingId: data.borrowingId,
                kondisiBarang: totalRusak === 0 ? 'Baik' : 'Ada yang rusak atau hilang',
                catatan: data.catatan || null
            }
        });
    });
};

module.exports = {
    getAllReturns,
    confirmReturn
};
