require('dotenv').config();



const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3000/api';
const PORT = process.env.PORT || '8080';
const ENABLE_WRAP = process.env.ENABLE_WRAP==='true';

module.exports = {
    BACKEND_URL,
    PORT,
    ENABLE_WRAP,
};