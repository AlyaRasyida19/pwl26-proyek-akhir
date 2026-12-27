const Joi = require('joi');

// Validasi pengajuan peminjaman
const borrowingSchema = Joi.object({
    tanggalPinjam: Joi.date().iso().required()
        .messages({
            'date.base': 'Tanggal pinjam tidak valid',
            'date.format': 'Tanggal pinjam tidak valid',
            'any.required': 'Tanggal pinjam wajib diisi'
        }),

    tanggalKembali: Joi.date().iso().min(Joi.ref('tanggalPinjam')).required()
        .messages({
            'date.base': 'Tanggal kembali tidak valid',
            'date.format': 'Tanggal kembali tidak valid',
            'date.min': 'Tanggal kembali tidak boleh sebelum tanggal pinjam',
            'any.required': 'Tanggal kembali wajib diisi'
        }),

    tujuan: Joi.string().min(5).max(190).required()
        .messages({
            'string.empty': 'Tujuan wajib diisi',
            'string.min': 'Tujuan minimal 5 karakter',
            'string.max': 'Tujuan maksimal 190 karakter',
            'any.required': 'Tujuan wajib diisi'
        }),

    // Satu pengajuan boleh berisi beberapa barang, tetapi tidak boleh dobel
    items: Joi.array().min(1).unique('itemId').required()
        .items(Joi.object({
            itemId: Joi.number().integer().positive().required()
                .messages({ 'any.required': 'Barang wajib dipilih' }),
            jumlah: Joi.number().integer().min(1).required()
                .messages({
                    'number.base': 'Jumlah harus berupa angka',
                    'number.integer': 'Jumlah harus berupa bilangan bulat',
                    'number.min': 'Jumlah minimal 1',
                    'any.required': 'Jumlah wajib diisi'
                })
        }))
        .messages({
            'array.min': 'Pilih minimal satu barang',
            'array.unique': 'Barang yang sama tidak boleh dipilih dua kali',
            'any.required': 'Pilih minimal satu barang'
        })
});

// Validasi alasan penolakan
const rejectSchema = Joi.object({
    alasanPenolakan: Joi.string().min(5).max(190).required()
        .messages({
            'string.empty': 'Alasan penolakan wajib diisi',
            'string.min': 'Alasan penolakan minimal 5 karakter',
            'string.max': 'Alasan penolakan maksimal 190 karakter',
            'any.required': 'Alasan penolakan wajib diisi'
        })
});

module.exports = {
    borrowingSchema,
    rejectSchema
};
