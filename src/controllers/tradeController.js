const OKXClient = require('../services/okxClient');
const logger = require('../utils/logger');
const Joi = require('joi');

const okxClient = new OKXClient();

// 下单请求验证规则
const placeOrderSchema = Joi.object({
  instId: Joi.string().required(),
  tdMode: Joi.string().valid('cross', 'isolated', 'cash').required(),
  side: Joi.string().valid('buy', 'sell').required(),
  ordType: Joi.string().valid('market', 'limit', 'post_only', 'fok', 'ioc').required(),
  sz: Joi.string().required(),
  px: Joi.string().when('ordType', {
    is: 'limit',
    then: Joi.required(),
    otherwise: Joi.optional()
  }),
  posSide: Joi.string().valid('long', 'short', 'net').optional(),
  reduceOnly: Joi.boolean().optional(),
  tag: Joi.string().optional()
});

class TradeController {
  // 下单
  async placeOrder(req, res) {
    try {
      // 验证请求参数
      const { error, value } = placeOrderSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          message: '参数验证失败',
          error: error.details[0].message
        });
      }

      const result = await okxClient.placeOrder(value);
      
      res.json({
        success: true,
        data: result,
        message: '下单成功'
      });
    } catch (error) {
      logger.error('下单失败:', error);
      res.status(500).json({
        success: false,
        message: '下单失败',
        error: error.message
      });
    }
  }

  // 取消订单
  async cancelOrder(req, res) {
    try {
      const { instId, ordId } = req.body;
      
      if (!instId || !ordId) {
        return res.status(400).json({
          success: false,
          message: '交易对ID和订单ID不能为空'
        });
      }

      const result = await okxClient.cancelOrder(instId, ordId);
      
      res.json({
        success: true,
        data: result,
        message: '取消订单成功'
      });
    } catch (error) {
      logger.error('取消订单失败:', error);
      res.status(500).json({
        success: false,
        message: '取消订单失败',
        error: error.message
      });
    }
  }

  // 获取订单信息
  async getOrderInfo(req, res) {
    try {
      const { instId, ordId } = req.query;
      
      if (!instId || !ordId) {
        return res.status(400).json({
          success: false,
          message: '交易对ID和订单ID不能为空'
        });
      }

      const result = await okxClient.getOrderInfo(instId, ordId);
      
      res.json({
        success: true,
        data: result,
        message: '获取订单信息成功'
      });
    } catch (error) {
      logger.error('获取订单信息失败:', error);
      res.status(500).json({
        success: false,
        message: '获取订单信息失败',
        error: error.message
      });
    }
  }

  // 获取未完成订单
  async getPendingOrders(req, res) {
    try {
      const { instType = 'SPOT' } = req.query;
      const result = await okxClient.getPendingOrders(instType);
      
      res.json({
        success: true,
        data: result,
        message: '获取未完成订单成功'
      });
    } catch (error) {
      logger.error('获取未完成订单失败:', error);
      res.status(500).json({
        success: false,
        message: '获取未完成订单失败',
        error: error.message
      });
    }
  }

  // 获取历史订单
  async getOrderHistory(req, res) {
    try {
      const { instType = 'SPOT', limit = 100 } = req.query;
      const result = await okxClient.getOrderHistory(instType, limit);
      
      res.json({
        success: true,
        data: result,
        message: '获取历史订单成功'
      });
    } catch (error) {
      logger.error('获取历史订单失败:', error);
      res.status(500).json({
        success: false,
        message: '获取历史订单失败',
        error: error.message
      });
    }
  }
}

module.exports = new TradeController();
