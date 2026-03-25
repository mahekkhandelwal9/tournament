import React from 'react';

function Step3Config({ data, updateData }) {
  const isCricket = data.sport === 'Cricket';
  const isFootball = data.sport === 'Football';

  return (
    <div className="animate-fade-in" style={{ padding: '1rem 0' }}>
      <h2>Tournament Configuration</h2>
      <p style={{ marginBottom: '2rem' }}>Set the rules and limits for your {data.sport} matches.</p>

      {/* Sport Specific Fields */}
      {isCricket && (
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ flex: '1', minWidth: '200px' }}>
            <label>Ball Type</label>
            <div className="choice-grid">
              <div 
                className={`choice-card ${data.ballType === 'Leather' ? 'selected' : ''}`}
                style={{ padding: '1rem' }}
                onClick={() => updateData({ ballType: 'Leather' })}
              >
                <span>Leather</span>
              </div>
              <div 
                className={`choice-card ${data.ballType === 'Tennis' ? 'selected' : ''}`}
                style={{ padding: '1rem' }}
                onClick={() => updateData({ ballType: 'Tennis' })}
              >
                <span>Tennis</span>
              </div>
            </div>
          </div>

          <div className="form-group" style={{ flex: '1', minWidth: '200px' }}>
            <label>Field Type</label>
            <div className="choice-grid">
              <div 
                className={`choice-card ${data.cricketFieldType === 'Ground' ? 'selected' : ''}`}
                style={{ padding: '1rem' }}
                onClick={() => updateData({ cricketFieldType: 'Ground' })}
              >
                <span>Ground</span>
              </div>
              <div 
                className={`choice-card ${data.cricketFieldType === 'Box Cricket' ? 'selected' : ''}`}
                style={{ padding: '1rem' }}
                onClick={() => updateData({ cricketFieldType: 'Box Cricket' })}
              >
                <span>Box Cricket</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {isFootball && (
        <div className="form-group">
          <label>Field Option</label>
          <div className="choice-grid">
            <div 
              className={`choice-card ${data.footballFieldType === 'Ground' ? 'selected' : ''}`}
              style={{ padding: '1rem' }}
              onClick={() => updateData({ footballFieldType: 'Ground' })}
            >
              <span>Ground (11v11 / 7v7)</span>
            </div>
            <div 
              className={`choice-card ${data.footballFieldType === 'Box' ? 'selected' : ''}`}
              style={{ padding: '1rem' }}
              onClick={() => updateData({ footballFieldType: 'Box' })}
            >
              <span>Box (Turf / 5v5)</span>
            </div>
          </div>
        </div>
      )}

      {/* Shared and Mixed Fields */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
        <div className="form-group" style={{ flex: '1', minWidth: '200px' }}>
          <label>Start Date</label>
          <input 
            type="date" 
            value={data.startDate}
            onChange={(e) => updateData({ startDate: e.target.value })}
          />
        </div>
        {isCricket && (
          <div className="form-group" style={{ flex: '1', minWidth: '200px' }}>
            <label>End Date</label>
            <input 
              type="date" 
              value={data.endDate}
              onChange={(e) => updateData({ endDate: e.target.value })}
            />
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div className="form-group" style={{ flex: '1', minWidth: '150px' }}>
          <label>Number of Teams</label>
          <input 
            type="number" 
            placeholder="e.g. 16" 
            min="2"
            value={data.numberOfTeams}
            onChange={(e) => updateData({ numberOfTeams: e.target.value })}
          />
        </div>
        <div className="form-group" style={{ flex: '1', minWidth: '150px' }}>
          <label>Players per Team</label>
          <input 
            type="number" 
            placeholder={isCricket ? "e.g. 15" : "e.g. 11"}
            min="1"
            value={data.playersPerTeam}
            onChange={(e) => updateData({ playersPerTeam: e.target.value })}
          />
        </div>
        {isCricket && (
          <div className="form-group" style={{ flex: '1', minWidth: '150px' }}>
            <label>Total Overs</label>
            <select 
              value={data.cricketTotalOvers}
              onChange={(e) => updateData({ cricketTotalOvers: e.target.value })}
            >
              <option value="">Select Format...</option>
              <option value="10">T10 (10 Overs)</option>
              <option value="20">T20 (20 Overs)</option>
              <option value="40">Pro T40 (40 Overs)</option>
              <option value="50">ODI (50 Overs)</option>
              <option value="Custom">Custom...</option>
            </select>
          </div>
        )}
      </div>
    </div>
  );
}

export default Step3Config;
