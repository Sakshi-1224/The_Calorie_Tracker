import { Sequelize } from 'sequelize';

// Initialize Sequelize to use a local SQLite file
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './calorie-tracker.sqlite', // This file will be auto-generated
  logging: false // Set to true if you want to see SQL queries in the console
});

export default sequelize;