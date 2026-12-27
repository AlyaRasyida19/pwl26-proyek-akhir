require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

const PORT = process.env.PORT || 3000;

// Hanya alamat front end yang boleh mengakses API dari browser
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));

// Middleware untuk membaca JSON
app.use(express.json());

// Routes
const homeRoutes = require('./src/routes/homeRoutes');
const authRoutes = require('./src/routes/authRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes');
const itemRoutes = require('./src/routes/itemRoutes');
const borrowingRoutes = require('./src/routes/borrowingRoutes');
const returnRoutes = require('./src/routes/returnRoutes');
const userRoutes = require('./src/routes/userRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');

app.use('/', homeRoutes);
app.use('/auth', authRoutes);
app.use('/categories', categoryRoutes);
app.use('/items', itemRoutes);
app.use('/borrowings', borrowingRoutes);
app.use('/returns', returnRoutes);
app.use('/users', userRoutes);
app.use('/dashboard', dashboardRoutes);

// Middleware jika endpoint tidak ditemukan
app.use((req, res, next) => {
    const error = new Error('Endpoint tidak ditemukan');
    error.statusCode = 404;
    next(error);
});

// Centralized Error Handler
const errorHandler = require('./src/middlewares/errorHandler');
app.use(errorHandler);

// Menjalankan server
// (tidak dijalankan saat file ini dipanggil oleh pengujian)
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server SIPRA berjalan di http://localhost:${PORT}`);
    });
}

module.exports = app;
