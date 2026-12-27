const Joi = require('joi');

const jumlah = Joi.number().integer().min(0).required()
    .messages({
        'number.base': 'Jumlah harus berupa angka',
        'number.integer': 'Jumlah harus berupa bilangan bulat',
        'number.min': 'Jumlah tidak boleh kurang dari 0',
        'any.required': 'Jumlah baik dan rusak wajib diisi'
    });

// Validasi hasil pemeriksaan pengembalian
const returnSchema = Joi.object({
    borrowingId: Joi.number().integer().positive().required()
        .messages({ 'any.required': 'Data peminjaman wajib dipilih' }),

    catatan: Joi.string().max(190).allow('', null)
        .messages({ 'string.max': 'Catatan maksimal 190 karakter' }),

    details: Joi.array().min(1).unique('id').required()
        .items(Joi.object({
            id: Joi.number().integer().positive().required(),
            jumlahBaik: jumlah,
            jumlahRusak: jumlah
        }))
        .messages({
            'array.min': 'Hasil pemeriksaan barang wajib diisi',
            'any.required': 'Hasil pemeriksaan barang wajib diisi'
        })
});

module.exports = returnSchema;
