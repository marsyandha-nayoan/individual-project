'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class AIRequest extends Model {
    static associate(models) {
      AIRequest.belongsTo(models.User, { foreignKey: 'UserId' });
    }
  }
  
  AIRequest.init({
    UserId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    mood: {
      type: DataTypes.STRING,
      allowNull: false
    },
    flowerName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    flowerMeaning: DataTypes.TEXT,
    description: DataTypes.TEXT,
    imageUrl: DataTypes.TEXT,
    requestDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'AIRequest',
  });
  
  return AIRequest;
};