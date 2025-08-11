const express = require('express');
const marketController = require('../controllers/marketController');

const router = express.Router();

// 获取交易对信息
router.get('/instruments', marketController.getInstruments);

// 获取实时价格
router.get('/ticker/:instId', marketController.getTicker);

// 获取所有实时价格
router.get('/tickers', marketController.getAllTickers);

// 获取K线数据
router.get('/kline/:instId', marketController.getKlineData);

// 获取深度数据
router.get('/orderbook/:instId', marketController.getOrderBook);

module.exports = router;
