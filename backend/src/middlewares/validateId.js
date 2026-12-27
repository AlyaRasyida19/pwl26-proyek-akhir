// Memastikan id di alamat URL berupa angka, misalnya /items/5
const validateId = (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        const error = new Error('ID tidak valid');
        error.statusCode = 400;
        return next(error);
    }

    next();
};

module.exports = validateId;
