const Joi = require('joi');

// Validasi data kategori
const categorySchema = Joi.object({
    nama: Joi.string()
        .min(3)
        .max(50)
        .required()
        .messages({
            'string.empty': 'Nama kategori wajib diisi',
            'string.min': 'Nama kategori minimal 3 karakter',
            'string.max': 'Nama kategori maksimal 50 karakter',
            'any.required': 'Nama kategori wajib diisi'
        })
});

module.exports = {
    categorySchema
};