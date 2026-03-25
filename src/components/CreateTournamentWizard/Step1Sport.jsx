import React from 'react';

function Step1Sport({ data, updateData }) {
  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Choose Your Sport</h2>
      <p style={{ textAlign: 'center', marginBottom: '3rem' }}>Select the sport for this tournament.</p>
      
      <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
        <div 
          className={`glass-panel choice-card ${data.sport === 'Cricket' ? 'selected' : ''}`}
          style={{ width: '200px', padding: '3rem 2rem' }}
          onClick={() => updateData({ sport: 'Cricket' })}
        >
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏏</div>
          <h3 style={{ margin: 0 }}>Cricket</h3>
        </div>
        
        <div 
          className={`glass-panel choice-card ${data.sport === 'Football' ? 'selected' : ''}`}
          style={{ width: '200px', padding: '3rem 2rem' }}
          onClick={() => updateData({ sport: 'Football' })}
        >
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚽</div>
          <h3 style={{ margin: 0 }}>Football</h3>
        </div>
      </div>
    </div>
  );
}

export default Step1Sport;
