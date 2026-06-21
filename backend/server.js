import express from 'express';
import cors from 'cors';
import sequelize from './config/database.js';
import foodRoutes from './routes/foodRoutes.js';
import goalRoutes from './routes/goalRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/foods', foodRoutes);
app.use('/api/goal', goalRoutes);

// Sync Database and Start Server
sequelize.sync({ alter: true }) // 'alter: true' updates the schema safely if you change the model later
  .then(() => {
    console.log('✅ SQLite Database Synced');
    app.listen(PORT, () => {
      console.log(`🚀 Backend server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Database sync failed:', err);
  });