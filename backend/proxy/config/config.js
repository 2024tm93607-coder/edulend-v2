require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 5001,
  BACKEND_URL: process.env.BACKEND_URL || 'http://127.0.0.1:4000',
  MONGO_URI: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/equipment_lending',

  JWT_SECRET: process.env.JWT_SECRET || 'default-secret',
  JWT_EXPIRE: process.env.JWT_EXPIRE || '7d',

  NODE_ENV: process.env.NODE_ENV || 'development',

  HTTP_TIMEOUT: process.env.HTTP_TIMEOUT || 5000
};
