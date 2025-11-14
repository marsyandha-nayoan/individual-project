const express = require('express');
const router = express.Router();
const AIController = require('../controllers/aiController');
const { authentication } = require('../middlewares/authentication');

router.use(authentication);
router.get('/check', AIController.checkTodayRequest);
router.post('/recommend', AIController.getFlowerRecommendation);
router.get('/history', AIController.getRequestHistory);

module.exports = router;