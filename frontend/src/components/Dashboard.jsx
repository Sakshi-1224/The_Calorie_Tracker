import React from 'react';

const Dashboard = ({ totals, budget }) => {
  const caloriePercent = Math.min((totals.calories / budget.calories) * 100, 100);
  const isOverBudget = totals.calories > budget.calories;
  const calorieColor = isOverBudget ? 'var(--danger)' : 'var(--success)';

  return (
    <div className="dashboard-card">
      <div className="progress-header">
        <h2>Daily Budget</h2>
        <span style={{ fontWeight: 600, color: isOverBudget ? 'var(--danger)' : 'var(--text-main)' }}>
          {totals.calories} <span style={{ color: 'var(--text-muted)' }}>/ {budget.calories} kcal</span>
        </span>
      </div>
      
      <div className="progress-container" style={{ height: '24px' }}>
        <div 
          className="progress-bar" 
          style={{ width: `${caloriePercent}%`, backgroundColor: calorieColor }}
        />
      </div>

      <div className="macro-grid">
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <strong>Protein</strong>
            <span>{totals.protein}g / {budget.protein}g</span>
          </div>
          <div className="progress-container macro-bar">
            <div className="progress-bar" style={{ width: `${Math.min((totals.protein / budget.protein) * 100, 100)}%`, backgroundColor: 'var(--primary)' }} />
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <strong>Carbs</strong>
            <span>{totals.carbs}g / {budget.carbs}g</span>
          </div>
          <div className="progress-container macro-bar">
            <div className="progress-bar" style={{ width: `${Math.min((totals.carbs / budget.carbs) * 100, 100)}%`, backgroundColor: 'var(--warning)' }} />
          </div>
        </div>

        <div>
           <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <strong>Fats</strong>
            <span>{totals.fats}g / {budget.fats}g</span>
          </div>
          <div className="progress-container macro-bar">
            <div className="progress-bar" style={{ width: `${Math.min((totals.fats / budget.fats) * 100, 100)}%`, backgroundColor: 'var(--secondary)' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;