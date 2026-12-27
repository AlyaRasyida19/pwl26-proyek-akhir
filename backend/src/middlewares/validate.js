const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body || {}, {
            abortEarly: false
        });

        if (error) {
            return res.status(400).json({
                success: false,
                message: 'Validasi gagal',
                errors: error.details.map((detail) => detail.message)
            });
        }

        // Memakai data yang sudah dirapikan Joi, misalnya "5" menjadi 5
        req.body = value;

        next();
    };
};

module.exports = validate;
