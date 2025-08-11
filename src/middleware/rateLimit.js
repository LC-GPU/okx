const rateLimit = require('express-rate-limit');
const logger = require('../utils/logger');

// 通用限流中间件
const createRateLimit = (windowMs, max, message) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      success: false,
      message
    },
    handler: (req, res) => {
      logger.warn(`Rate limit exceeded for IP: ${req.ip}`);
      res.status(429).json({
        success: false,
        message
      });
    },
    standardHeaders: true,
    legacyHeaders: false
  });
};

// 公共API限流 (每分钟600次请求)
const publicApiLimit = createRateLimit(
  60 * 1000, // 1分钟
  600,
  '公共API请求过于频繁，请稍后再试'
);

// 私有API限流 (每分钟100次请求)
const privateApiLimit = createRateLimit(
  60 * 1000, // 1分钟
  100,
  '私有API请求过于频繁，请稍后再试'
);

// 交易API限流 (每分钟60次请求)
const tradeApiLimit = createRateLimit(
  60 * 1000, // 1分钟
  60,
  '交易API请求过于频繁，请稍后再试'
);

module.exports = {
  publicApiLimit,
  privateApiLimit,
  tradeApiLimit
};
