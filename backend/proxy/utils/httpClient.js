const axios = require('axios');
const config = require('../config/config');

const httpClient = axios.create({
  baseURL: config.BACKEND_URL,
  timeout: config.HTTP_TIMEOUT
});

module.exports = httpClient;
