import React from 'react';

function Homescreen({ onStartCreate, onGoDashboard }) {
  return (
    <div className="glass-panel animate-fade-in" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', background: 'var(--primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>
          Xplode Tournaments
        </h1>
        <p style={{ fontSize: '1.1rem', marginTop: '0.5rem' }}>Centralized power and simple operations for organizers.</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <div className="glass-panel" style={{ flex: '1', minWidth: '250px', padding: '2rem', cursor: 'pointer' }} onClick={onGoDashboard}>
          <h3>View Tournaments</h3>
          <p>Manage your existing events, teams, and registrations.</p>
          <div style={{ marginTop: '1.5rem', color: 'var(--primary)', fontWeight: '600' }}>Review Dashboard &rarr;</div>
        </div>

        <div className="glass-panel" style={{ flex: '1', minWidth: '250px', padding: '2rem', border: '1px solid var(--primary)', cursor: 'pointer' }} onClick={onStartCreate}>
          <h3>Create New</h3>
          <p>Setup a new Cricket or Football tournament in minutes.</p>
          <button className="btn btn-primary" style={{ marginTop: '1.5rem', width: '100%' }}>Add New Tournament</button>
        </div>
      </div>
    </div>
  );
}

export default Homescreen;
