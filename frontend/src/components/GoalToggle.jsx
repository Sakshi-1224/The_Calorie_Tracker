import React from 'react';

const GoalToggle = ({ currentGoal, onGoalChange }) => {
  const goals = [
    { id: 'weight_loss', label: 'Weight Loss' },
    { id: 'maintenance', label: 'Maintenance' },
    { id: 'muscle_gain', label: 'Muscle Gain' }
  ];

  return (
    <div className="toggle-container">
      {goals.map((g) => (
        <button
          key={g.id}
          className={`toggle-btn ${currentGoal === g.id ? 'active' : ''}`}
          onClick={() => onGoalChange(g.id)}
        >
          {g.label}
        </button>
      ))}
    </div>
  );
};

export default GoalToggle;