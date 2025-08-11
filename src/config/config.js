require('dotenv').config();

const config = {
  server: {
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development'
  },
  okx: {
    apiKey: process.env.OKX_API_KEY,
    secretKey: process.env.OKX_SECRET_KEY,
    passphrase: process.env.OKX_PASSPHRASE,
    sandbox: process.env.OKX_SANDBOX === 'true',
    baseUrl: process.env.OKX_SANDBOX === 'true' 
      ? 'https://www.okx.com' 
      : 'https://www.okx.com'
  },
  logging: {
    level: process.env.LOG_LEVEL || 'info'
  }
};

module.exports = config;
