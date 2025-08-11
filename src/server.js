const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const config = require('./config/config');
const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');
const { validateApiKey } = require('./middleware/auth');
const { publicApiLimit, privateApiLimit, tradeApiLimit } = require('./middleware/rateLimit');

// 导入路由
const marketRoutes = require('./routes/market');
const accountRoutes = require('./routes/account');
const tradeRoutes = require('./routes/trade');

const app = express();

// 基础中间件
app.use(helmet()); // 安全头部
app.use(cors()); // 跨域支持
app.use(express.json({ limit: '10mb' })); // JSON解析
app.use(express.urlencoded({ extended: true })); // URL编码解析

// 健康检查端点
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'OKX Trading Backend is running',
    timestamp: new Date().toISOString(),
    environment: config.server.env
  });
});

// API根路径
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: '欢迎使用OKX交易接口',
    version: '1.0.0',
    endpoints: {
      market: {
        instruments: 'GET /api/market/instruments',
        ticker: 'GET /api/market/ticker/:instId',
        tickers: 'GET /api/market/tickers',
        kline: 'GET /api/market/kline/:instId',
        orderbook: 'GET /api/market/orderbook/:instId'
      },
      account: {
        balance: 'GET /api/account/balance',
        positions: 'GET /api/account/positions'
      },
      trade: {
        placeOrder: 'POST /api/trade/order',
        cancelOrder: 'DELETE /api/trade/order',
        getOrder: 'GET /api/trade/order',
        pendingOrders: 'GET /api/trade/orders/pending',
        orderHistory: 'GET /api/trade/orders/history'
      }
    }
  });
});

// 公共市场数据路由 (有限流)
app.use('/api/market', publicApiLimit, marketRoutes);

// 私有账户路由 (需要验证和限流)
app.use('/api/account', privateApiLimit, validateApiKey, accountRoutes);

// 交易路由 (需要验证和严格限流)
app.use('/api/trade', tradeApiLimit, validateApiKey, tradeRoutes);

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `路由 ${req.originalUrl} 不存在`
  });
});

// 全局错误处理
app.use(errorHandler);

// 启动服务器
const PORT = config.server.port;
const server = app.listen(PORT, () => {
  logger.info(`OKX Trading Backend started on port ${PORT}`);
  logger.info(`Environment: ${config.server.env}`);
  logger.info(`Health check: http://localhost:${PORT}/health`);
  logger.info(`API documentation: http://localhost:${PORT}/api`);
});

// 优雅关闭
process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    logger.info('Process terminated');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT received. Shutting down gracefully...');
  server.close(() => {
    logger.info('Process terminated');
    process.exit(0);
  });
});

// 未捕获的异常处理
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Rejection:', err);
  server.close(() => {
    process.exit(1);
  });
});

module.exports = app;