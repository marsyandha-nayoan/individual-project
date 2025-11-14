const { Favorite } = require('../models');
const axios = require('axios')

class FavoriteController {
  // Get all favorites untuk user yang sedang login
  static async getFavorites(req, res, next) {
    try {
      const UserId = req.user.id;
      
      const favorites = await Favorite.findAll({
        where: { UserId },
        order: [['createdAt', 'DESC']]
      });
      
      res.status(200).json({
        favorites
      });
    } catch (error) {
      next(error);
    }
  }
  
  // Add flower to favorites
   static async addFavorite(req, res, next) {
    try {
      const UserId = req.user.id;
      let { flowerId, flowerName, scientificName, family, kingdom, imageUrl } = req.body;

      if (!flowerId) {
        throw { name: 'BadRequest', message: 'flowerId is required' };
      }

      // cek apakah udah difavorit
      const existing = await Favorite.findOne({ where: { UserId, flowerId } });
      if (existing) {
        throw { name: 'BadRequest', message: 'Flower already in favorites' };
      }

      // kalo gak ada flowerName, ambil data dari GBIF
      if (!flowerName) {
        const { data } = await axios.get(`https://api.gbif.org/v1/species/${flowerId}`);
        flowerName = data.commonName || data.vernacularName || data.scientificName;
        scientificName = data.scientificName;
        family = data.family;
        kingdom = data.kingdom;
        imageUrl = `https://source.unsplash.com/800x600/?${encodeURIComponent(data.scientificName)}`;
      }

      const favorite = await Favorite.create({
        UserId,
        flowerId,
        flowerName,
        scientificName,
        family,
        kingdom,
        imageUrl
      });

      res.status(201).json({
        message: 'Flower added to favorites',
        favorite
      });
    } catch (error) {
        console.log(error)
      next(error);
    }
  }
  
  // Remove from favorites
  static async removeFavorite(req, res, next) {
  try {
    const UserId = req.user.id;
    const { flowerId } = req.params; // ambil flowerId dari URL

    console.log(UserId, flowerId)
    // Cari favorite berdasarkan UserId dan flowerId
    const favorite = await Favorite.findOne({
      where: { UserId, flowerId }
    });

    if (!favorite) {
      throw { name: 'NotFound', message: 'Favorite flower not found' };
    }

    // Hapus favorite
    await favorite.destroy();

    res.status(200).json({
      message: 'Flower removed from favorites'
    });
  } catch (error) {
    next(error);
  }
}

  
  // Check if flower is favorited
  static async checkFavorite(req, res, next) {
    try {
      const UserId = req.user.id;
      const { flowerId } = req.params;
      
      const favorite = await Favorite.findOne({
        where: { UserId, flowerId }
      });
      
      res.status(200).json({
        isFavorited: !!favorite,
        favorite: favorite || null
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = FavoriteController;