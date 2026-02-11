const { ENABLE_WRAP } = require("../config/env");
const crypto = require("crypto");

module.exports = (err, req, res, next) => {
    console.error(err.stack);
    
    const statusCode = err.response?.status || err.status || 500;
    const errorData = err.response?.data;
    
    // If wrapping is disabled, return the original error response
    if (!ENABLE_WRAP) {
        return res.status(statusCode).json(errorData || { message: err.message });
    }
    
    // Check if error data already has the wrapped format
    if (errorData && 
        typeof errorData === 'object' &&
        'statusCode' in errorData && 
        'success' in errorData && 
        'data' in errorData) {
        return res.status(statusCode).json(errorData);
    }
    
    // Wrap the error in standard format
    const response = {
        statusCode: statusCode,
        success: false,
        message: errorData?.message || err.message || 'Internal Server Error',
        data: errorData || null,
        correlationId: req.headers['x-correlation-id'] || crypto.randomUUID(),
        timestamp: new Date().toISOString()
    };

    res.status(statusCode).json(response);
};