const config = require('../config/config');
const logger = require('../utils/logger');

// API密钥验证中间件
const validateApiKey = (req, res, next) => {
  try {
    // 检查是否配置了API密钥
    if (!config.okx.apiKey || !config.okx.secretKey || !config.okx.passphrase) {
      logger.error('OKX API credentials not configured');
      return res.status(500).json({
        success: false,
        message: 'API凭据未配置，请联系管理员'
      });
    }

    next();
  } catch (error) {
    logger.error('API key validation failed:', error);
    res.status(500).json({
      success: false,
      message: 'API验证失败'
    });
  }
};

module.exports = {
  validateApiKey
};
