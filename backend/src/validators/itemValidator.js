const Joi = require('joi');

const itemSchema = Joi.object({
    nama: Joi.string().min(3).max(100).required()
        .messages({
            'string.empty': 'Nama barang wajib diisi',
            'string.min': 'Nama barang minimal 3 karakter',
            'string.max': 'Nama barang maksimal 100 karakter',
            'any.required': 'Nama barang wajib diisi'
        }),

    kodeBarang: Joi.string().max(50).required()
        .messages({
            'string.empty': 'Kode barang wajib diisi',
            'string.max': 'Kode barang maksimal 50 karakter',
            'any.required': 'Kode barang wajib diisi'
        }),

    deskripsi: Joi.string().max(190).allow('', null)
        .messages({
            'string.max': 'Deskripsi maksimal 190 karakter'
        }),

    stok: Joi.number().integer().min(0).required()
        .messages({
            'number.base': 'Stok harus berupa angka',
            'number.integer': 'Stok harus berupa bilangan bulat',
            'number.min': 'Stok tidak boleh kurang dari 0',
            'any.required': 'Stok wajib diisi'
        }),

    kondisi: Joi.string().valid('Baik', 'Perlu Perbaikan').optional()
        .messages({
            'any.only': 'Kondisi harus Baik atau Perlu Perbaikan'
        }),

    categoryId: Joi.number().integer().positive().required()
        .messages({
            'number.base': 'ID kategori harus berupa angka',
            'any.required': 'Kategori barang wajib dipilih'
        })
});

module.exports = itemSchema;