const logger = require('../utils/logger');

// 全局错误处理中间件
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // 记录错误日志
  logger.error(err);

  // Mongoose 验证错误
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message);
    error = {
      statusCode: 400,
      message: message.join(', ')
    };
  }

  // Mongoose 重复键错误
  if (err.code === 11000) {
    const message = '资源已存在';
    error = {
      statusCode: 400,
      message
    };
  }

  // Mongoose 错误的 ObjectId
  if (err.name === 'CastError') {
    const message = '资源未找到';
    error = {
      statusCode: 404,
      message
    };
  }

  // OKX API 错误
  if (err.response && err.response.data) {
    const okxError = err.response.data;
    error = {
      statusCode: err.response.status || 500,
      message: okxError.msg || okxError.message || '外部API调用失败'
    };
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || '服务器内部错误'
  });
};

module.exports = errorHandler;