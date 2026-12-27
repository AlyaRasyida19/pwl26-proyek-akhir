const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || err.status || 500;
    let message = err.message;

    // Kode error dari Prisma diterjemahkan ke pesan yang mudah dipahami
    if (err.code === 'P2002') {
        statusCode = 409;
        message = 'Data sudah ada, gunakan nama atau kode lain';
    } else if (err.code === 'P2003') {
        statusCode = 409;
        message = 'Data masih terhubung dengan data lain, atau data yang dipilih tidak ada';
    } else if (err.code === 'P2025') {
        statusCode = 404;
        message = 'Data tidak ditemukan';
    } else if (statusCode === 500) {
        // Rincian error hanya ditulis di terminal, tidak dikirim ke pengguna
        console.error(err);
        message = 'Terjadi kesalahan pada server';
    }

    res.status(statusCode).json({
        success: false,
        message: message
    });
};

module.exports = errorHandler;
