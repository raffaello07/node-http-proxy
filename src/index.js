const express = require('express');
const { json } = require('body-parser');
const { PORT } = require('./config/env');
const errorHandler  = require('./middleware/errorHandler');
const logger = require('./middleware/logger');
const proxyRoutes = require('./routes/proxy');

const app = express();

// Middleware
app.use(logger);
app.use(json());

// Routes
app.use('/api', proxyRoutes);

// Error handling middleware
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});