import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const FoodLog = sequelize.define('FoodLog', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  weight: {
    type: DataTypes.FLOAT,
    allowNull: false // Weight in grams
  },
  calories: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  protein: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  carbs: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  fats: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
});

export default FoodLog;