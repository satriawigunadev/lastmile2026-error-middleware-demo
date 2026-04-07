const express = require('express');
const app = express();
const errorHandler = require('./middleware/errorHandler');

const PORT = 3000;

// ✅ Middleware JSON parser
app.use(express.json());

/* ================= ROUTES ================= */

// ✅ Success route
app.get('/success', (req, res) => {
    res.json({
        success: true,
        message: "Request successful"
    });
});

// ✅ Error route (manual error)
app.get('/error', (req, res, next) => {
    const error = new Error("This is a forced error!");
    error.status = 500;
    next(error);
});

// ✅ Custom error example
app.get('/custom-error', (req, res, next) => {
    const error = new Error("Custom bad request");
    error.status = 400;
    next(error);
});

/* ================= 404 HANDLER ================= */
app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.status = 404;
    next(error);
});

/* ================= ERROR MIDDLEWARE ================= */
app.use(errorHandler);

// ✅ Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});