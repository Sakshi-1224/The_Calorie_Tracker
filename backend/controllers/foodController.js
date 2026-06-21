import FoodLog from '../models/FoodLog.js';

// Simulated Baseline Database (Nutrients per 100g)
const foodBaselines = {
  'chicken': { calories: 165, protein: 31, carbs: 0, fats: 3.6 },
  'rice': { calories: 130, protein: 2.7, carbs: 28, fats: 0.3 },
  'apple': { calories: 52, protein: 0.3, carbs: 14, fats: 0.2 },
  'egg': { calories: 155, protein: 13, carbs: 1.1, fats: 11 },
  // Default fallback if food is not in our mock database
  'default': { calories: 100, protein: 5, carbs: 10, fats: 5 } 
};

export const getLogs = async (req, res) => {
  try {
    const logs = await FoodLog.findAll();
    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch food logs' });
  }
};

export const addLog = async (req, res) => {
  try {
    const { name, weight } = req.body;
    
    // Normalize string for database lookup
    const lookupName = name.toLowerCase().trim();
    const baseline = foodBaselines[lookupName] || foodBaselines['default'];

    // Nutrient Scaling Algorithm (Multiplier based on 100g baseline)
    const multiplier = weight / 100;

    const newLog = await FoodLog.create({
      name,
      weight,
      calories: Math.round(baseline.calories * multiplier),
      protein: Math.round(baseline.protein * multiplier * 10) / 10,
      carbs: Math.round(baseline.carbs * multiplier * 10) / 10,
      fats: Math.round(baseline.fats * multiplier * 10) / 10,
    });

    res.status(201).json(newLog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add food log' });
  }
};

export const deleteLog = async (req, res) => {
  try {
    const { id } = req.params;
    await FoodLog.destroy({ where: { id } });
    res.status(200).json({ message: 'Log deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete food log' });
  }
};