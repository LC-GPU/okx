const express = require('express');
const accountController = require('../controllers/accountController');

const router = express.Router();

// 获取账户余额
router.get('/balance', accountController.getBalance);

// 获取持仓信息
router.get('/positions', accountController.getPositions);

module.exports = router;
