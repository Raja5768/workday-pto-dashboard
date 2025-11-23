const express = require('express');
const router = express.Router();
const workdayController = require('../controllers/workdayController');

router.get('/pto-balances', workdayController.getPtoBalances);
router.get('/absences', workdayController.getAbsences);
router.post('/request-timeoff', workdayController.requestTimeOff);

module.exports = router;
