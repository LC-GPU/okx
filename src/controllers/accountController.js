const OKXClient = require('../services/okxClient');
const logger = require('../utils/logger');

const okxClient = new OKXClient();

class AccountController {
  // 获取账户余额
  async getBalance(req, res) {
    try {
      const result = await okxClient.getAccountBalance();
      
      res.json({
        success: true,
        data: result,
        message: '获取账户余额成功'
      });
    } catch (error) {
      logger.error('获取账户余额失败:', error);
      res.status(500).json({
        success: false,
        message: '获取账户余额失败',
        error: error.message
      });
    }
  }

  // 获取持仓信息
  async getPositions(req, res) {
    try {
      const { instType = 'SWAP' } = req.query;
      const result = await okxClient.getPositions(instType);
      
      res.json({
        success: true,
        data: result,
        message: '获取持仓信息成功'
      });
    } catch (error) {
      logger.error('获取持仓信息失败:', error);
      res.status(500).json({
        success: false,
        message: '获取持仓信息失败',
        error: error.message
      });
    }
  }
}

module.exports = new AccountController();
