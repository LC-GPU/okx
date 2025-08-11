const OKXClient = require('../services/okxClient');
const logger = require('../utils/logger');

const okxClient = new OKXClient();

class MarketController {
  // 获取交易对信息
  async getInstruments(req, res) {
    try {
      const { instType = 'SPOT' } = req.query;
      const result = await okxClient.getInstruments(instType);
      
      res.json({
        success: true,
        data: result,
        message: '获取交易对信息成功'
      });
    } catch (error) {
      logger.error('获取交易对信息失败:', error);
      res.status(500).json({
        success: false,
        message: '获取交易对信息失败',
        error: error.message
      });
    }
  }

  // 获取实时价格
  async getTicker(req, res) {
    try {
      const { instId } = req.params;
      if (!instId) {
        return res.status(400).json({
          success: false,
          message: '交易对ID不能为空'
        });
      }

      const result = await okxClient.getTicker(instId);
      
      res.json({
        success: true,
        data: result,
        message: '获取实时价格成功'
      });
    } catch (error) {
      logger.error('获取实时价格失败:', error);
      res.status(500).json({
        success: false,
        message: '获取实时价格失败',
        error: error.message
      });
    }
  }

  // 获取所有实时价格
  async getAllTickers(req, res) {
    try {
      const { instType = 'SPOT' } = req.query;
      const result = await okxClient.getAllTickers(instType);
      
      res.json({
        success: true,
        data: result,
        message: '获取所有实时价格成功'
      });
    } catch (error) {
      logger.error('获取所有实时价格失败:', error);
      res.status(500).json({
        success: false,
        message: '获取所有实时价格失败',
        error: error.message
      });
    }
  }

  // 获取K线数据
  async getKlineData(req, res) {
    try {
      const { instId } = req.params;
      const { bar = '1m', limit = 100 } = req.query;

      if (!instId) {
        return res.status(400).json({
          success: false,
          message: '交易对ID不能为空'
        });
      }

      const result = await okxClient.getKlineData(instId, bar, limit);
      
      res.json({
        success: true,
        data: result,
        message: '获取K线数据成功'
      });
    } catch (error) {
      logger.error('获取K线数据失败:', error);
      res.status(500).json({
        success: false,
        message: '获取K线数据失败',
        error: error.message
      });
    }
  }

  // 获取深度数据
  async getOrderBook(req, res) {
    try {
      const { instId } = req.params;
      const { sz = 20 } = req.query;

      if (!instId) {
        return res.status(400).json({
          success: false,
          message: '交易对ID不能为空'
        });
      }

      const result = await okxClient.getOrderBook(instId, sz);
      
      res.json({
        success: true,
        data: result,
        message: '获取深度数据成功'
      });
    } catch (error) {
      logger.error('获取深度数据失败:', error);
      res.status(500).json({
        success: false,
        message: '获取深度数据失败',
        error: error.message
      });
    }
  }
}

module.exports = new MarketController();
