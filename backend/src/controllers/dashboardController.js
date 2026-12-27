const {
    getDashboard
} = require('../services/dashboardService');

// Menampilkan ringkasan dashboard
const getSummary = async (req, res, next) => {
    try {
        const data = await getDashboard(req.user);

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil ringkasan',
            data: data
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getSummary
};
