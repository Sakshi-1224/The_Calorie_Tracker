import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Dashboard from './components/Dashboard';
import LoggingPanel from './components/LoggingPanel';
import DailyHistory from './components/DailyHistory';
import GoalToggle from './components/GoalToggle';

const API_FOOD_URL = 'http://localhost:5000/api/foods';
const API_GOAL_URL = 'http://localhost:5000/api/goal';

function App() {
  const [logs, setLogs] = useState([]);
  const [currentGoal, setCurrentGoal] = useState('maintenance');
  const [budget, setBudget] = useState(null);
  const [showWarning, setShowWarning] = useState(false);

  // Fetch initial data
  useEffect(() => {
    fetchLogs();
    fetchGoal();
  }, []);

  const fetchLogs = async () => {
    const response = await axios.get(API_FOOD_URL);
    setLogs(response.data);
  };

  const fetchGoal = async () => {
    const response = await axios.get(API_GOAL_URL);
    setCurrentGoal(response.data.goal);
    setBudget(response.data.budget);
  };

  const handleGoalChange = async (newGoal) => {
    try {
      const response = await axios.put(API_GOAL_URL, { goal: newGoal });
      setCurrentGoal(response.data.goal);
      setBudget(response.data.budget);
    } catch (error) {
      console.error("Error updating goal:", error);
    }
  };

  // ... (Keep handleAddFood and handleDeleteFood exactly the same)
  const handleAddFood = async (foodData) => {
    const response = await axios.post(API_FOOD_URL, foodData);
    setLogs([...logs, response.data]);
  };

  const handleDeleteFood = async (id) => {
    await axios.delete(`${API_FOOD_URL}/${id}`);
    setLogs(logs.filter(log => log.id !== id));
  };

  const totals = logs.reduce((acc, log) => ({
    calories: acc.calories + log.calories,
    protein: acc.protein + log.protein,
    carbs: acc.carbs + log.carbs,
    fats: acc.fats + log.fats
  }), { calories: 0, protein: 0, carbs: 0, fats: 0 });

  // Dynamic Warning Trigger: Watches both totals AND the active budget
  useEffect(() => {
    if (budget && totals.calories > budget.calories) {
      setShowWarning(true);
    } else {
      setShowWarning(false); // Instantly clears warning if switching to Muscle Gain puts them back under budget
    }
  }, [totals.calories, budget]);

  return (
    <div className="app-container">
      <h1>NutriTrack Pro</h1>
      
      <GoalToggle currentGoal={currentGoal} onGoalChange={handleGoalChange} />
      
      {budget && <Dashboard totals={totals} budget={budget} />}
      
      <LoggingPanel onAddFood={handleAddFood} />
      <DailyHistory logs={logs} onDelete={handleDeleteFood} />

      {showWarning && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 style={{ color: 'var(--danger)', marginTop: 0 }}>⚠️ Daily Budget Exceeded!</h2>
            <p>You have surpassed your calorie limit for your {currentGoal.replace('_', ' ')} goal.</p>
            <button onClick={() => setShowWarning(false)}>Acknowledge</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;