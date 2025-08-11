# OKX交易所后端API项目

## 🚀 项目概述

这是一个基于Node.js + Express构建的OKX(欧易)交易所后端API系统，提供完整的加密货币交易功能。

## ✨ 主要功能

### 📊 市场数据
- 实时价格获取
- K线数据查询
- 订单薄深度数据
- 交易对信息
- 市场统计数据

### 👤 账户管理
- 账户余额查询
- 持仓信息获取
- 资产明细查看
- 交易历史记录

### 💰 交易功能
- 限价单/市价单下单
- 订单管理（取消、修改）
- 订单状态查询
- 成交历史记录

## 🛠️ 技术栈

- **后端框架**: Node.js + Express
- **HTTP客户端**: Axios
- **日志系统**: Winston
- **数据验证**: Joi
- **安全防护**: Helmet + CORS
- **限流保护**: express-rate-limit

## 📁 项目结构

```
src/
├── config/          # 配置文件
│   └── config.js    # 主配置
├── controllers/     # 控制器层
│   ├── accountController.js
│   ├── marketController.js
│   └── tradeController.js
├── middleware/      # 中间件
│   ├── auth.js      # 认证中间件
│   ├── errorHandler.js  # 错误处理
│   └── rateLimit.js # 限流中间件
├── routes/          # 路由定义
│   ├── account.js
│   ├── market.js
│   └── trade.js
├── services/        # 服务层
│   └── okxClient.js # OKX API客户端
├── utils/           # 工具函数
│   └── logger.js    # 日志工具
└── server.js        # 主服务器文件
```

## 🔧 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0
- OKX API密钥

## 🚀 快速开始

1. **安装依赖**
   ```bash
   npm install
   ```

2. **配置环境变量**
   ```bash
   cp env.example .env
   # 编辑.env文件，填入您的OKX API凭据
   ```

3. **启动服务**
   ```bash
   # 开发模式
   npm run dev
   
   # 生产模式
   npm start
   
   # Windows快速启动
   start.bat
   ```

4. **测试接口**
   ```bash
   # 健康检查
   curl http://localhost:3000/health
   
   # 获取API文档
   curl http://localhost:3000/api
   ```

## 📡 API接口

### 市场数据接口
- `GET /api/market/instruments` - 获取交易对信息
- `GET /api/market/ticker/:instId` - 获取实时价格
- `GET /api/market/tickers` - 获取所有实时价格
- `GET /api/market/kline/:instId` - 获取K线数据
- `GET /api/market/orderbook/:instId` - 获取订单薄

### 账户接口
- `GET /api/account/balance` - 获取账户余额
- `GET /api/account/positions` - 获取持仓信息

### 交易接口
- `POST /api/trade/order` - 下单
- `DELETE /api/trade/order` - 取消订单
- `GET /api/trade/order` - 获取订单信息
- `GET /api/trade/orders/pending` - 获取未完成订单
- `GET /api/trade/orders/history` - 获取历史订单

## 🔒 安全特性

- ✅ API签名验证
- ✅ 请求频率限制
- ✅ CORS跨域保护
- ✅ 安全HTTP头部
- ✅ 环境变量保护
- ✅ 错误信息过滤

## 📊 监控和日志

- 结构化日志记录
- 错误追踪和告警
- 性能监控
- API调用统计

## 🔄 部署建议

### Docker部署
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

### PM2进程管理
```bash
npm install -g pm2
pm2 start src/server.js --name okx-backend
pm2 startup
pm2 save
```

## 📈 性能优化

- 连接池管理
- 请求缓存机制
- 压缩响应数据
- 异步非阻塞处理

## 🧪 测试

```bash
# 运行测试
npm test

# 代码覆盖率
npm run coverage
```

## 📄 许可证

ISC

## 🤝 贡献

欢迎提交Issue和Pull Request！

## ⚠️ 免责声明

本项目仅供学习和开发使用，实际交易请谨慎操作，自负盈亏风险。

## 📞 联系方式

- 项目地址: https://github.com/LC-GPU/okx
- 问题反馈: 请通过GitHub Issues提交

---

**Happy Trading! 🚀**
