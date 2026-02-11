const { ENABLE_WRAP } = require("../config/env");
const crypto = require("crypto");

function wrapResponse(response) {
  if (ENABLE_WRAP) {
    const backendData = response.data;

    // Check if backend already returns wrapped format
    if (
      backendData &&
      typeof backendData === "object" &&
      "statusCode" in backendData &&
      "success" in backendData &&
      "data" in backendData
    ) {
      return backendData;
    }

    return {
      statusCode: response.status,
      success: true,
      message: "Request processed successfully",
      data: backendData,
      correlationId: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };
  }
  return response.data;
}

module.exports = wrapResponse;
