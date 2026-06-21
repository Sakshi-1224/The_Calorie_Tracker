// Default prototype state
let currentGoal = 'maintenance';

// Defined Macro Targets
const budgets = {
  'weight_loss': { calories: 1600, protein: 140, carbs: 120, fats: 50 },
  'maintenance': { calories: 2000, protein: 150, carbs: 200, fats: 65 },
  'muscle_gain': { calories: 2500, protein: 180, carbs: 300, fats: 80 }
};

export const getGoal = (req, res) => {
  res.status(200).json({ goal: currentGoal, budget: budgets[currentGoal] });
};

export const updateGoal = (req, res) => {
  const { goal } = req.body;
  if (budgets[goal]) {
    currentGoal = goal;
    res.status(200).json({ goal: currentGoal, budget: budgets[currentGoal] });
  } else {
    res.status(400).json({ error: 'Invalid fitness goal' });
  }
};