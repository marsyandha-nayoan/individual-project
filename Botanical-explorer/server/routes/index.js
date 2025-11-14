const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const flowerRoutes = require('./flowers');
const favoriteRoutes = require('./favorites');
const aiRoutes = require('./ai');
const errorHandler = require('../middlewares/errorHandler');

// Health check
router.get('/', (req, res) => {
  res.json({ message: 'Botanical Explorer API is running 🌸' });
});

// Mount routes
router.use('/auth', authRoutes);
router.use('/flowers', flowerRoutes);
router.use('/favorites', favoriteRoutes);
router.use('/ai', aiRoutes);

router.use(errorHandler)
module.exports = router;