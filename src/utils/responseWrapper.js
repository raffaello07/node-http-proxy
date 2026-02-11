const { ENABLE_WRAP } = require("../config/env");

function wrapResponse(backendResponse, correlationId) {
    if (ENABLE_WRAP) {
    return {
        success: true,
        data: backendResponse,
        correlationId: correlationId || "123-random"
    };
}
return backendResponse
}

module.exports = wrapResponse;