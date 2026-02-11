const axios = require("axios");
const { BACKEND_URL } = require("../config/env");

const backURL = new URL(BACKEND_URL);

const requestTranslator = (req) => {
  const { method, url, body, headers } = req;
  const backendUrl = `${BACKEND_URL}${url}`;
  console.warn("backendUrl", backendUrl);
  return {
    method,
    url: backendUrl,
    data: body,
    headers: {
      ...headers,
      host: backURL.hostname, // Set the Host header to the backend URL
    },
  };
};

module.exports = requestTranslator;
