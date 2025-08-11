const axios = require('axios');
const crypto = require('crypto');
const config = require('../config/config');
const logger = require('../utils/logger');

class OKXClient {
  constructor() {
    this.apiKey = config.okx.apiKey;
    this.secretKey = config.okx.secretKey;
    this.passphrase = config.okx.passphrase;
    this.baseUrl = config.okx.baseUrl;
    
    this.client = axios.create({
      baseURL: this.baseUrl,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  // 生成签名
  generateSignature(timestamp, method, requestPath, body = '') {
    const message = timestamp + method.toUpperCase() + requestPath + body;
    return crypto.createHmac('sha256', this.secretKey).update(message).digest('base64');
  }

  // 获取认证头部
  getAuthHeaders(method, requestPath, body = '') {
    const timestamp = new Date().toISOString();
    const signature = this.generateSignature(timestamp, method, requestPath, body);
    
    return {
      'OK-ACCESS-KEY': this.apiKey,
      'OK-ACCESS-SIGN': signature,
      'OK-ACCESS-TIMESTAMP': timestamp,
      'OK-ACCESS-PASSPHRASE': this.passphrase
    };
  }

  // 公共API请求（无需认证）
  async publicRequest(endpoint, params = {}) {
    try {
      const response = await this.client.get(endpoint, { params });
      return response.data;
    } catch (error) {
      logger.error('Public API request failed:', error.message);
      throw error;
    }
  }

  // 私有API请求（需要认证）
  async privateRequest(method, endpoint, data = {}) {
    try {
      const body = method.toUpperCase() === 'GET' ? '' : JSON.stringify(data);
      const headers = this.getAuthHeaders(method, endpoint, body);
      
      const config = {
        method: method.toLowerCase(),
        url: endpoint,
        headers,
        ...(method.toUpperCase() !== 'GET' && { data })
      };

      const response = await this.client(config);
      return response.data;
    } catch (error) {
      logger.error('Private API request failed:', error.message);
      throw error;
    }
  }

  // 获取账户余额
  async getAccountBalance() {
    return await this.privateRequest('GET', '/api/v5/account/balance');
  }

  // 获取持仓信息
  async getPositions(instType = 'SWAP') {
    return await this.privateRequest('GET', '/api/v5/account/positions', { instType });
  }

  // 获取交易对信息
  async getInstruments(instType = 'SPOT') {
    return await this.publicRequest('/api/v5/public/instruments', { instType });
  }

  // 获取实时价格
  async getTicker(instId) {
    return await this.publicRequest('/api/v5/market/ticker', { instId });
  }

  // 获取所有实时价格
  async getAllTickers(instType = 'SPOT') {
    return await this.publicRequest('/api/v5/market/tickers', { instType });
  }

  // 获取K线数据
  async getKlineData(instId, bar = '1m', limit = 100) {
    return await this.publicRequest('/api/v5/market/candles', {
      instId,
      bar,
      limit
    });
  }

  // 获取深度数据
  async getOrderBook(instId, sz = 20) {
    return await this.publicRequest('/api/v5/market/books', { instId, sz });
  }

  // 下单
  async placeOrder(orderData) {
    return await this.privateRequest('POST', '/api/v5/trade/order', orderData);
  }

  // 取消订单
  async cancelOrder(instId, ordId) {
    return await this.privateRequest('POST', '/api/v5/trade/cancel-order', {
      instId,
      ordId
    });
  }

  // 获取订单信息
  async getOrderInfo(instId, ordId) {
    return await this.privateRequest('GET', '/api/v5/trade/order', {
      instId,
      ordId
    });
  }

  // 获取未完成订单
  async getPendingOrders(instType = 'SPOT') {
    return await this.privateRequest('GET', '/api/v5/trade/orders-pending', {
      instType
    });
  }

  // 获取历史订单
  async getOrderHistory(instType = 'SPOT', limit = 100) {
    return await this.privateRequest('GET', '/api/v5/trade/orders-history', {
      instType,
      limit
    });
  }
}

module.exports = OKXClient;
