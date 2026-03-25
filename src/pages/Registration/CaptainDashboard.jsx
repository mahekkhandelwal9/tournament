import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTeam, getTournament, updateTeam } from '../../utils/storage';

function CaptainDashboard() {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const [team, setTeam] = useState(null);
  const [tournament, setTournament] = useState(null);
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    const t = getTeam(teamId);
    if (t) {
      setTeam(t);
      const tourn = getTournament(t.tournamentId);
      if (tourn) setTournament(tourn);
    }
  }, [teamId]);

  if (!team || !tournament) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Dashboard...</div>;

  const totalFee = Number(tournament.tournamentFee) || 0;
  const playersRequired = Number(tournament.playersPerTeam) || 1;
  const fundsCollected = team.fundsCollected || 0;
  const balanceRemaining = Math.max(0, totalFee - fundsCollected);
  const isReadyToConfirm = team.players.length >= playersRequired && balanceRemaining === 0;

  const handleConfirmTeam = () => {
    updateTeam(teamId, { status: 'Confirmed' });
    setIsConfirming(true);
    setTimeout(() => {
      alert('Success! Funds transferred to Organizer. Your team is officially in the tournament!');
      navigate('/');
    }, 1500);
  };

  const handleDisband = () => {
    if (window.confirm('Are you sure you want to disband this team? All pooled funds will be marked for refund.')) {
      updateTeam(teamId, { status: 'Cancelled' });
      alert('Team cancelled. Players will be refunded automatically (Simulated).');
      navigate('/');
    }
  };

  if (isConfirming) {
    return (
      <div className="animate-fade-in" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2>Transferring Escrow Funds...</h2>
        <p>Please wait while we lock in your registration with the organizer.</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '2rem auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ margin: 0 }}>Captain's Escrow Dashboard</h2>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>Team: <strong>{team.teamName}</strong> • {tournament.eventName}</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        {/* Safe Pool Status */}
        <div className="glass-panel" style={{ flex: '2', minWidth: '300px' }}>
          <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Safe Pool Tracker</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span>Funds Collected</span>
            <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>₹{fundsCollected.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <span>Total Tournament Fee</span>
            <span>₹{totalFee.toFixed(2)}</span>
          </div>

          <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden', marginBottom: '1rem' }}>
            <div style={{ width: `${Math.min(100, (fundsCollected / totalFee) * 100)}%`, height: '100%', background: 'var(--success)' }}></div>
          </div>

          {balanceRemaining > 0 ? (
            <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '1rem', borderRadius: '8px' }}>
              <p style={{ margin: 0, color: '#f87171', fontSize: '0.9rem' }}>
                <strong>Shortfall: ₹{balanceRemaining.toFixed(2)}</strong><br/>
                Wait for more players to pay, or tap below to pay the difference yourself.
              </p>
              <button className="btn btn-outline" 
                onClick={() => {
                  const updated = updateTeam(teamId, { fundsCollected: totalFee });
                  setTeam(updated);
                }}
                style={{ marginTop: '1rem', width: '100%', borderColor: '#f87171', color: '#f87171' }}>
                Fund Remaining Balance (₹{balanceRemaining.toFixed(2)})
              </button>
            </div>
          ) : (
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1rem', borderRadius: '8px', color: 'var(--success)' }}>
              <strong>Funding Complete!</strong> Ready to transfer to organizer.
            </div>
          )}
        </div>

        {/* Players List */}
        <div className="glass-panel" style={{ flex: '1.5', minWidth: '250px' }}>
          <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
            Roster ({team.players.length}/{playersRequired})
          </h3>
          
          {team.players.length === 0 ? (
             <p style={{ color: 'var(--text-muted)' }}>No players have joined yet.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {team.players.map((p, i) => (
                <li key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div>
                    <strong>{p.name}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.role || 'Player'}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    {p.hasPaid ? (
                      <span style={{ color: 'var(--success)', fontSize: '0.85rem' }}>Paid ₹{p.amountPaid}</span>
                    ) : (
                      <span style={{ color: '#f87171', fontSize: '0.85rem' }}>Unpaid</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'space-between' }}>
        <button className="btn btn-secondary" onClick={handleDisband} style={{ color: '#f87171', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
          Cancel & Refund
        </button>
        <button 
          className="btn btn-primary" 
          onClick={handleConfirmTeam} 
          disabled={!isReadyToConfirm && balanceRemaining > 0}
          style={{ 
            background: isReadyToConfirm || balanceRemaining === 0 ? 'var(--success)' : 'var(--bg-card)',
            color: isReadyToConfirm || balanceRemaining === 0 ? '#fff' : 'var(--text-muted)' 
          }}
        >
          Confirm Team & Transfer Funds
        </button>
      </div>

    </div>
  );
}

export default CaptainDashboard;
