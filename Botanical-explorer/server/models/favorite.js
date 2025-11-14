'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Favorite extends Model {
    static associate(models) {
      Favorite.belongsTo(models.User, { foreignKey: 'UserId' });
    }
  }
  
  Favorite.init({
    UserId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    flowerId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    flowerName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    scientificName: DataTypes.STRING,
    family: DataTypes.STRING,
    kingdom: DataTypes.STRING,
    imageUrl: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'Favorite',
  });
  
  return Favorite;
};