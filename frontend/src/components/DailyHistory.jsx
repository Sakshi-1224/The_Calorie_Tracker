import React from 'react';
import { Trash2 } from 'lucide-react';

const DailyHistory = ({ logs, onDelete }) => {
  return (
    <div className="panel-card">
      <h3>Daily History</h3>
      {logs.length === 0 ? <p>No meals logged yet.</p> : null}
      
      <div className="history-grid">
        {logs.map((log) => (
          <div key={log.id} className="history-item">
            <div>
              <strong>{log.name.charAt(0).toUpperCase() + log.name.slice(1)}</strong> ({log.weight}g)
              <div style={{ fontSize: '0.85rem', color: '#666' }}>
                {log.calories} kcal | P: {log.protein}g | C: {log.carbs}g | F: {log.fats}g
              </div>
            </div>
            <button className="delete-btn" onClick={() => onDelete(log.id)}>
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyHistory;