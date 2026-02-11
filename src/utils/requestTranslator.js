const axios = require("axios");
const { BACKEND_URL } = require("../config/env");

const backURL = new URL(BACKEND_URL);

const requestTranslator = (req) => {
  const { method, url, body, headers } = req;
  const backendUrl = `${BACKEND_URL}${url}`;
  
  // Log incoming headers for debugging
  console.warn("backendUrl", backendUrl);
  console.warn("Incoming headers:", JSON.stringify(headers, null, 2));
  
  // Headers that should not be forwarded (hop-by-hop headers)
  const headersToExclude = [
    'host',
    'connection',
    'keep-alive',
    'transfer-encoding',
    'upgrade',
    'proxy-authenticate',
    'proxy-authorization',
    'te',
    'trailer',
  ];
  
  // Filter and forward headers
  const forwardedHeaders = {};
  Object.keys(headers).forEach(key => {
    if (!headersToExclude.includes(key.toLowerCase())) {
      forwardedHeaders[key] = headers[key];
    }
  });
  
  // Set the correct Host header for the backend
  forwardedHeaders['host'] = backURL.hostname;
  
  console.warn("Forwarded headers:", JSON.stringify(forwardedHeaders, null, 2));
  
  // Methods that should not have a body
  const methodsWithoutBody = ['GET', 'HEAD', 'DELETE', 'OPTIONS'];
  
  // Determine if we should send body data
  let requestData = undefined;
  if (!methodsWithoutBody.includes(method.toUpperCase())) {
    // Only include body if it's not empty
    if (body && Object.keys(body).length > 0) {
      requestData = body;
    }
  }
  
  return {
    method,
    url: backendUrl,
    data: requestData,
    headers: forwardedHeaders,
  };
};

module.exports = requestTranslator;
