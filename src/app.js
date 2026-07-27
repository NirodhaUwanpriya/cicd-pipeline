// src/app.js
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.status(200).json({ message: "Hello World! CI/CD Pipeline is Live!" });
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: "UP" });
});

module.exports = app;

// Only start the server if file is run directly (prevents supertest port locking issues)
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}