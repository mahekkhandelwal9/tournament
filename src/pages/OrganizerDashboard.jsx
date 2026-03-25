import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTournaments, getTeams } from '../utils/storage';

function OrganizerDashboard() {
  const navigate = useNavigate();
  const [tournaments, setTournaments] = useState([]);
  const [selectedTournament, setSelectedTournament] = useState(null);
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    setTournaments(getTournaments());
  }, []);

  useEffect(() => {
    if (selectedTournament) {
      setTeams(getTeams(selectedTournament.id));
    }
  }, [selectedTournament]);

  const copyMasterLink = () => {
    if (!selectedTournament) return;
    const url = `${window.location.origin}/master-register/${selectedTournament.id}`;
    navigator.clipboard.writeText(url);
    alert('Master Registration Link Copied to Clipboard!\nShare this with Captains.');
  };

  const interestedTeams = teams.filter(t => t.status === 'Interested');
  const fillingTeams = teams.filter(t => t.status === 'Filling');
  const confirmedTeams = teams.filter(t => t.status === 'Confirmed');

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Organizer Dashboard</h2>
        <button className="btn btn-secondary" onClick={() => navigate('/')}>&larr; Home</button>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        {/* Sidebar: Tournaments List */}
        <div className="glass-panel" style={{ flex: '1', minWidth: '300px', maxHeight: '80vh', overflowY: 'auto' }}>
          <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>Your Tournaments</h3>
          {tournaments.length === 0 ? (
            <p>No tournaments yet. Click Home to create one.</p>
          ) : (
            tournaments.map(t => (
              <div 
                key={t.id} 
                onClick={() => setSelectedTournament(t)}
                style={{
                  padding: '1rem', 
                  background: selectedTournament?.id === t.id ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                  borderRadius: '8px', 
                  marginBottom: '1rem',
                  cursor: 'pointer',
                  border: selectedTournament?.id === t.id ? '1px solid var(--primary-hover)' : '1px solid transparent'
                }}
              >
                <h4 style={{ margin: 0 }}>{t.eventName || 'Unnamed Tournament'}</h4>
                <div style={{ fontSize: '0.85rem', color: selectedTournament?.id === t.id ? '#fff' : 'var(--text-muted)' }}>
                  ID: {t.id} • {t.sport}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Main Content: Teams Kanban */}
        <div style={{ flex: '2', minWidth: '500px' }}>
          {selectedTournament ? (
            <div className="glass-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                  <h3 style={{ margin: 0 }}>{selectedTournament.eventName}</h3>
                  <p style={{ margin: 0 }}>Tracking Team Registrations</p>
                </div>
                <button className="btn btn-primary" onClick={copyMasterLink}>
                  Copy Master Form Link
                </button>
              </div>

              {/* Kanban Board */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                
                {/* Column 1 */}
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
                  <h4 style={{ color: '#fbbf24', marginBottom: '1rem', borderBottom: '2px solid #fbbf24', paddingBottom: '0.5rem' }}>
                    Interested ({interestedTeams.length})
                  </h4>
                  {interestedTeams.map(team => (
                    <div key={team.id} className="summary-card" style={{ padding: '1rem', marginBottom: '0.5rem' }}>
                      <h5 style={{ margin: 0 }}>{team.teamName}</h5>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Capt: {team.captainName}</span>
                    </div>
                  ))}
                  {interestedTeams.length === 0 && <p style={{ fontSize: '0.9rem', textAlign: 'center' }}>No teams yet.</p>}
                </div>

                {/* Column 2 */}
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
                  <h4 style={{ color: '#38bdf8', marginBottom: '1rem', borderBottom: '2px solid #38bdf8', paddingBottom: '0.5rem' }}>
                    Filling (${fillingTeams.length})
                  </h4>
                  {fillingTeams.map(team => (
                    <div key={team.id} className="summary-card" style={{ padding: '1rem', marginBottom: '0.5rem' }}>
                      <h5 style={{ margin: 0 }}>{team.teamName}</h5>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{team.players?.length} Players Joined</span>
                      <div style={{ marginTop: '0.5rem', width: '100%', height: '4px', background: '#333', borderRadius: '2px' }}>
                         <div style={{ width: `${(team.players?.length / selectedTournament.playersPerTeam) * 100}%`, height: '100%', background: '#38bdf8' }}></div>
                      </div>
                    </div>
                  ))}
                  {fillingTeams.length === 0 && <p style={{ fontSize: '0.9rem', textAlign: 'center' }}>No teams filling.</p>}
                </div>

                {/* Column 3 */}
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: '1rem', borderBottom: '2px solid var(--success)', paddingBottom: '0.5rem' }}>
                    Confirmed ({confirmedTeams.length})
                  </h4>
                  {confirmedTeams.map(team => (
                    <div key={team.id} className="summary-card" style={{ padding: '1rem', marginBottom: '0.5rem', border: '1px solid var(--success)' }}>
                      <h5 style={{ margin: 0 }}>{team.teamName}</h5>
                      <span style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 'bold' }}>Paid & Locked</span>
                      <br/>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{team.players?.length} Players</span>
                    </div>
                  ))}
                  {confirmedTeams.length === 0 && <p style={{ fontSize: '0.9rem', textAlign: 'center' }}>No confirmed teams.</p>}
                </div>

              </div>
            </div>
          ) : (
            <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <p style={{ textAlign: 'center' }}>Select a tournament from the left to view registrations.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OrganizerDashboard;
