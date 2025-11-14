const express = require('express');
const router = express.Router();
const FlowerController = require('../controllers/flowerController');


router.get('/search', FlowerController.searchFlowers);
router.get('/popular', FlowerController.getPopularFlowers);
router.get('/:id', FlowerController.getFlowerDetail);

module.exports = router;