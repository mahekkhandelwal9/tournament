import React from 'react';

function Step4Review({ data, updateData }) {
  return (
    <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
      <h2>Review & Publish</h2>
      <p style={{ marginBottom: '2rem' }}>Please review your tournament details and set the registration fee.</p>

      <div className="form-group" style={{ marginBottom: '2.5rem' }}>
        <label style={{ fontSize: '1.2rem', color: 'var(--primary)' }}>Registration Fee (Per Team/Player)</label>
        <div style={{ position: 'relative', marginTop: '0.5rem' }}>
          <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.2rem', color: 'var(--text-muted)' }}>₹</span>
          <input 
            type="number" 
            placeholder="0.00" 
            style={{ paddingLeft: '2.5rem', fontSize: '1.2rem', height: '60px' }}
            value={data.tournamentFee}
            onChange={(e) => updateData({ tournamentFee: e.target.value })}
          />
        </div>
        <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Leave as 0 if this is a free tournament.</p>
      </div>

      <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Summary</h3>
      
      <div className="summary-card">
        <div className="summary-row">
          <span className="summary-label">Tournament Name</span>
          <span className="summary-value">{data.eventName || 'Not set'}</span>
        </div>
        <div className="summary-row">
          <span className="summary-label">Sport</span>
          <span className="summary-value">{data.sport} {data.isCorporate ? '(Corporate)' : ''}</span>
        </div>
        {data.sport === 'Cricket' && (
          <>
            <div className="summary-row">
              <span className="summary-label">Ball & Field</span>
              <span className="summary-value">{data.ballType || '-'} / {data.cricketFieldType || '-'}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Format</span>
              <span className="summary-value">{data.cricketTotalOvers ? `${data.cricketTotalOvers} Overs` : '-'}</span>
            </div>
          </>
        )}
        {data.sport === 'Football' && (
          <div className="summary-row">
            <span className="summary-label">Field Type</span>
            <span className="summary-value">{data.footballFieldType || '-'}</span>
          </div>
        )}
        <div className="summary-row">
          <span className="summary-label">Teams & Players</span>
          <span className="summary-value">{data.numberOfTeams || 0} Teams • {data.playersPerTeam || 0} per side</span>
        </div>
        <div className="summary-row">
          <span className="summary-label">Timeline</span>
          <span className="summary-value">
            {data.startDate ? new Date(data.startDate).toLocaleDateString() : '-'} 
            {data.endDate && ` to ${new Date(data.endDate).toLocaleDateString()}`}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Step4Review;
