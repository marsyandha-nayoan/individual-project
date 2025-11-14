const express = require('express');
const router = express.Router();
const FavoriteController = require('../controllers/favoriteController');
const { authentication } = require('../middlewares/authentication');

router.use(authentication);

router.get('/', FavoriteController.getFavorites);
router.post('/', FavoriteController.addFavorite);
router.delete('/:flowerId', FavoriteController.removeFavorite);
router.get('/check/:flowerId', FavoriteController.checkFavorite);

module.exports = router;