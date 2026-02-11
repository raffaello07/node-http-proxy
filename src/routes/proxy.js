const https = require('https');
const express = require("express");
const translateRequest = require("../utils/requestTranslator");
const wrapResponse = require("../utils/responseWrapper");
const axios = require("axios");
const router = express.Router();

// Create an HTTPS agent that ignores certificate errors
const httpsAgent = new https.Agent({  
  rejectUnauthorized: false
});

router.use(async (req, res, next) => {
  try {
    const translatedRequest = translateRequest(req);
    const response = await axios({...translatedRequest, httpsAgent});
    const wrappedResponse = wrapResponse(response.data);
    res.json(wrappedResponse);
  } catch (error) {
    ///console.error('ERROR WHILE CALLING BACKEND', error)
    next(error);
  }
});

module.exports = router;
