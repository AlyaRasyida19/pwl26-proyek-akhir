const Joi = require('joi');

// Validasi registrasi
const registerSchema = Joi.object({
    nama: Joi.string()
        .min(3)
        .max(100)
        .required()
        .messages({
            'string.empty': 'Nama wajib diisi',
            'string.min': 'Nama minimal 3 karakter',
            'string.max': 'Nama maksimal 100 karakter',
            'any.required': 'Nama wajib diisi'
        }),

    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.email': 'Format email tidak valid',
            'string.empty': 'Email wajib diisi',
            'any.required': 'Email wajib diisi'
        }),

    password: Joi.string()
        .min(8)
        .required()
        .messages({
            'string.min': 'Password minimal 8 karakter',
            'string.empty': 'Password wajib diisi',
            'any.required': 'Password wajib diisi'
        })
});

// Validasi login
const loginSchema = Joi.object({
    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.email': 'Format email tidak valid',
            'string.empty': 'Email wajib diisi',
            'any.required': 'Email wajib diisi'
        }),

    password: Joi.string()
        .required()
        .messages({
            'string.empty': 'Password wajib diisi',
            'any.required': 'Password wajib diisi'
        })
});

module.exports = {
    registerSchema,
    loginSchema
};