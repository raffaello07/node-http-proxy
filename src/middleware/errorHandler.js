module.exports = (err, req, res, next) => {
    console.error(err.stack);
    
    const response = {
        success: false,
        message: err.message || 'Internal Server Error',
        correlationId: req.headers['x-correlation-id'] || 'N/A'
    };

    res.status(err.status || 500).json(response);
};