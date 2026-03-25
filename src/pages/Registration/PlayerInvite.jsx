import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getTeam, getTournament, addPlayerToTeam } from '../../utils/storage';

function PlayerInvite() {
  const { teamId } = useParams();
  const [team, setTeam] = useState(null);
  const [tournament, setTournament] = useState(null);
  
  const [playerName, setPlayerName] = useState('');
  const [playerRole, setPlayerRole] = useState('');
  const [hasPaid, setHasPaid] = useState(false);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const t = getTeam(teamId);
    if (t) {
      setTeam(t);
      const tourn = getTournament(t.tournamentId);
      if (tourn) setTournament(tourn);
    }
  }, [teamId]);

  if (!team || !tournament) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Team...</div>;

  const totalFee = Number(tournament.tournamentFee) || 0;
  const playersRequired = Number(tournament.playersPerTeam) || 1;
  const individualCut = (totalFee / playersRequired).toFixed(2);

  const handleJoin = (e) => {
    e.preventDefault();
    if (!playerName) return;

    addPlayerToTeam(teamId, {
      name: playerName,
      role: playerRole,
      hasPaid,
      amountPaid: hasPaid ? individualCut : 0
    });

    setJoined(true);
  };

  if (joined) {
    return (
      <div className="animate-fade-in" style={{ padding: '4rem 1rem', textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
        <h2 style={{ color: 'var(--success)' }}>You're In!</h2>
        <p>You have successfully joined <strong>{team.teamName}</strong>.</p>
        <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Your captain ({team.captainName}) has been notified. They will confirm the team once the pool is full.</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in glass-panel" style={{ maxWidth: '500px', margin: '2rem auto' }}>
      <h2 style={{ textAlign: 'center' }}>Join {team.teamName}</h2>
      <p style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--text-muted)' }}>
        Captain: {team.captainName} • Tournament: {tournament.eventName}
      </p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div className="summary-card" style={{ flex: '1', textAlign: 'center', margin: 0 }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Players Joined</span>
          <h3 style={{ margin: 0, color: 'var(--primary)' }}>{team.players.length} / {playersRequired}</h3>
        </div>
        <div className="summary-card" style={{ flex: '1', textAlign: 'center', margin: 0 }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Your Share</span>
          <h3 style={{ margin: 0, color: '#10b981' }}>₹{individualCut}</h3>
        </div>
      </div>

      <form onSubmit={handleJoin}>
        <div className="form-group">
          <label>Your Name</label>
          <input type="text" placeholder="John Doe" value={playerName} onChange={e => setPlayerName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Playing Role / Position (Optional)</label>
          <input type="text" placeholder="e.g. Batsman, Goalkeeper" value={playerRole} onChange={e => setPlayerRole(e.target.value)} />
        </div>

        {totalFee > 0 && (
          <div className="form-group" style={{ marginTop: '1.5rem', background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
            <h4 style={{ marginBottom: '1rem' }}>Payment Escrow</h4>
            <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>Scan the QR code below to pay your share into the Safe Pool. Upload the screenshot (Simulated via checkbox here).</p>
            
            <div style={{ width: '150px', height: '150px', background: '#fff', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=paytoorganizer-${tournament.id}`} alt="QR" style={{ width: '100%' }} />
            </div>

            <div className="toggle-container" onClick={() => setHasPaid(!hasPaid)}>
              <div className={`toggle-switch ${hasPaid ? 'active' : ''}`}>
                <div className="toggle-slider"></div>
              </div>
              <span style={{ fontSize: '0.9rem' }}>I have paid ₹{individualCut}</span>
            </div>
          </div>
        )}

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
          Join Team
        </button>
      </form>
    </div>
  );
}

export default PlayerInvite;
