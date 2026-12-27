const Joi = require('joi');

// Validasi perubahan role
const roleSchema = Joi.object({
    role: Joi.string().valid('PEMINJAM', 'ADMIN').required()
        .messages({
            'any.only': 'Role harus PEMINJAM atau ADMIN',
            'any.required': 'Role wajib diisi'
        })
});

module.exports = roleSchema;
