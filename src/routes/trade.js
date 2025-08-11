const express = require('express');
const tradeController = require('../controllers/tradeController');

const router = express.Router();

// 下单
router.post('/order', tradeController.placeOrder);

// 取消订单
router.delete('/order', tradeController.cancelOrder);

// 获取订单信息
router.get('/order', tradeController.getOrderInfo);

// 获取未完成订单
router.get('/orders/pending', tradeController.getPendingOrders);

// 获取历史订单
router.get('/orders/history', tradeController.getOrderHistory);

module.exports = router;
