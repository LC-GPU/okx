# OKX 交易所后端接口

这是一个用于连接欧易(OKX)交易所的Node.js后端API服务。

## 功能特性

- 🚀 **完整的OKX API集成** - 支持市场数据、账户管理、交易操作
- 🔐 **安全认证** - 完整的API签名验证机制
- 🛡️ **安全防护** - 包含CORS、Helmet安全头、限流保护
- 📊 **日志记录** - 完整的日志记录和错误追踪
- ⚡ **高性能** - 优化的HTTP客户端和连接池
- 🎯 **易于使用** - RESTful API设计，清晰的错误处理

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 文件为 `.env` 并填入您的OKX API凭据：

```bash
# OKX API 配置
OKX_API_KEY=your_api_key_here
OKX_SECRET_KEY=your_secret_key_here
OKX_PASSPHRASE=your_passphrase_here

# 服务器配置
PORT=3000
NODE_ENV=development

# 是否使用沙盒环境
OKX_SANDBOX=true

# 日志级别
LOG_LEVEL=info
```

### 3. 启动服务

```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

### 4. 验证服务

访问 `http://localhost:3000/health` 检查服务状态。

## API 文档

### 基础信息

- **Base URL**: `http://localhost:3000/api`
- **认证方式**: OKX API密钥
- **响应格式**: JSON

### 公共市场数据接口

#### 获取交易对信息
```http
GET /api/market/instruments?instType=SPOT
```

#### 获取实时价格
```http
GET /api/market/ticker/BTC-USDT
```

#### 获取所有实时价格
```http
GET /api/market/tickers?instType=SPOT
```

#### 获取K线数据
```http
GET /api/market/kline/BTC-USDT?bar=1m&limit=100
```

#### 获取深度数据
```http
GET /api/market/orderbook/BTC-USDT?sz=20
```

### 账户相关接口

#### 获取账户余额
```http
GET /api/account/balance
```

#### 获取持仓信息
```http
GET /api/account/positions?instType=SWAP
```

### 交易相关接口

#### 下单
```http
POST /api/trade/order
Content-Type: application/json

{
  "instId": "BTC-USDT",
  "tdMode": "cash",
  "side": "buy",
  "ordType": "limit",
  "sz": "0.001",
  "px": "45000"
}
```

#### 取消订单
```http
DELETE /api/trade/order
Content-Type: application/json

{
  "instId": "BTC-USDT",
  "ordId": "123456789"
}
```

#### 获取订单信息
```http
GET /api/trade/order?instId=BTC-USDT&ordId=123456789
```

#### 获取未完成订单
```http
GET /api/trade/orders/pending?instType=SPOT
```

#### 获取历史订单
```http
GET /api/trade/orders/history?instType=SPOT&limit=100
```

## 响应格式

### 成功响应
```json
{
  "success": true,
  "data": {
    // 实际数据
  },
  "message": "操作成功"
}
```

### 错误响应
```json
{
  "success": false,
  "message": "错误描述",
  "error": "详细错误信息"
}
```

## 限流规则

- **公共API**: 600次/分钟
- **私有API**: 100次/分钟  
- **交易API**: 60次/分钟

## 安全特性

1. **API签名验证** - 所有私有接口都需要正确的OKX API签名
2. **限流保护** - 防止API滥用
3. **CORS配置** - 跨域访问控制
4. **安全头部** - 使用Helmet设置安全HTTP头部
5. **错误处理** - 统一的错误处理和日志记录

## OKX API 申请

1. 登录 [OKX官网](https://www.okx.com)
2. 进入 **API管理** 页面
3. 创建新的API密钥
4. 记录 **API Key**、**Secret Key** 和 **Passphrase**
5. 设置API权限（读取、交易等）

## 项目结构

```
src/
├── config/          # 配置文件
├── controllers/     # 控制器
├── middleware/      # 中间件
├── routes/          # 路由定义
├── services/        # 服务层
├── utils/           # 工具函数
└── server.js        # 主服务器文件
```

## 开发指南

### 添加新的API端点

1. 在 `src/services/okxClient.js` 中添加新的API方法
2. 在相应的控制器中添加业务逻辑
3. 在路由文件中定义新的路由
4. 更新API文档

### 日志记录

项目使用Winston进行日志记录，日志文件保存在 `logs/` 目录下：

- `error.log` - 错误日志
- `combined.log` - 所有日志

### 错误处理

所有API错误都会被统一的错误处理中间件捕获和处理，包括：

- 参数验证错误
- OKX API错误
- 系统内部错误

## 部署建议

### 环境变量
- 生产环境设置 `NODE_ENV=production`
- 使用真实的OKX API凭据
- 设置适当的日志级别

### 进程管理
建议使用PM2进行进程管理：

```bash
npm install -g pm2
pm2 start src/server.js --name okx-backend
```

### 反向代理
建议使用Nginx作为反向代理：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 许可证

ISC

## 贡献

欢迎提交Issue和Pull Request！

## 免责声明

本项目仅供学习和开发使用。在实际交易中使用前，请充分测试并确保理解相关风险。
