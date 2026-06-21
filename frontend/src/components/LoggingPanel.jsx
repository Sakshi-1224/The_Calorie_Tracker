import React, { useState } from 'react';
import { Camera } from 'lucide-react';

const LoggingPanel = ({ onAddFood }) => {
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !weight) return;
    onAddFood({ name, weight: Number(weight) });
    setName('');
    setWeight('');
  };

  const handleSimulatedUpload = () => {
    // Simulating an AI scan recognizing a 250g Chicken breast
    onAddFood({ name: 'chicken', weight: 250 });
  };

  return (
    <div className="panel-card">
      <h3>Log a Meal</h3>
      <form onSubmit={handleSubmit} className="input-group">
        <input 
          type="text" 
          placeholder="Food Name (e.g., Apple, Rice)" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
        <input 
          type="number" 
          placeholder="Weight (g)" 
          value={weight} 
          onChange={(e) => setWeight(e.target.value)} 
        />
        <button type="submit">Log Food</button>
      </form>
      
      <button type="button" className="secondary" onClick={handleSimulatedUpload}>
        <Camera size={18} /> Simulate Image Upload
      </button>
    </div>
  );
};

export default LoggingPanel;