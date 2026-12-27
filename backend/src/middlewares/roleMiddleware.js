const authorize = (...allowedRoles) => {
    return (req, res, next) => {

        // Memeriksa apakah pengguna sudah terautentikasi
        if (!req.user) {
            const error = new Error('Silakan login terlebih dahulu');
            error.statusCode = 401;
            return next(error);
        }

        // Memeriksa apakah role pengguna memiliki izin
        if (!allowedRoles.includes(req.user.role)) {
            const error = new Error('Anda tidak memiliki hak akses');
            error.statusCode = 403;
            return next(error);
        }

        // Jika role sesuai, lanjutkan proses
        next();
    };
};

module.exports = authorize;