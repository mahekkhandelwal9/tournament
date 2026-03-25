import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTournament, saveTeam } from '../../utils/storage';

function MasterForm() {
  const { tournamentId } = useParams();
  const navigate = useNavigate();
  const [tournament, setTournament] = useState(null);
  const [teamName, setTeamName] = useState('');
  const [captainName, setCaptainName] = useState('');
  const [captainPhone, setCaptainPhone] = useState('');
  const [successTeamId, setSuccessTeamId] = useState(null);

  useEffect(() => {
    const t = getTournament(tournamentId);
    if (t) setTournament(t);
  }, [tournamentId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!teamName || !captainName || !captainPhone) return;
    
    const team = saveTeam({
      tournamentId,
      teamName,
      captainName,
      captainPhone
    });
    
    setSuccessTeamId(team.id);
  };

  const copyTeamLink = () => {
    const url = `${window.location.origin}/invite/${successTeamId}`;
    navigator.clipboard.writeText(url);
    alert('Team Invite Link Copied!\nSend this to your players on WhatsApp.');
  };

  if (!tournament) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Tournament...</div>;

  if (successTeamId) {
    return (
      <div className="animate-fade-in" style={{ padding: '4rem 1rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
        <h2 style={{ color: 'var(--success)' }}>Team Registered Conceptually!</h2>
        <p style={{ marginBottom: '2rem' }}>You are now the captain of <strong>{teamName}</strong>. To confirm your spot, you need your players to join and pay their portion of the fee into the Safe Pool.</p>
        
        <div className="summary-card">
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Your Unique Team Invite Link</p>
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem', wordBreak: 'break-all' }}>
            {window.location.origin}/invite/{successTeamId}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
          <button className="btn btn-primary" onClick={copyTeamLink}>Copy Invite Link</button>
          <button className="btn btn-secondary" onClick={() => navigate(`/captain/${successTeamId}`)}>Go to Escrow Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in glass-panel" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h2 style={{ textAlign: 'center' }}>Register Your Team</h2>
      <p style={{ textAlign: 'center', marginBottom: '2rem' }}>Tournament: <strong>{tournament.eventName}</strong></p>

      <div className="summary-card" style={{ marginBottom: '2rem', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
        <h4 style={{ margin: 0, color: 'var(--primary)' }}>How it Works:</h4>
        <ul style={{ paddingLeft: '1.2rem', marginTop: '0.5rem', color: 'var(--text-main)', fontSize: '0.9rem' }}>
          <li>Register your team name now.</li>
          <li>Get a unique WhatsApp link to share with your players.</li>
          <li>Players upload their QR payment proof via the link.</li>
          <li>Once enough players pay, you confirm the team! No fronting total cash!</li>
        </ul>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Team Name</label>
          <input type="text" placeholder="e.g. Thunderbolts FC" value={teamName} onChange={e => setTeamName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Captain Name</label>
          <input type="text" placeholder="Your full name" value={captainName} onChange={e => setCaptainName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>WhatsApp Number</label>
          <input type="text" placeholder="+1234567890" value={captainPhone} onChange={e => setCaptainPhone(e.target.value)} required />
        </div>
        
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
          Register Team & Get Invite Link
        </button>
      </form>
    </div>
  );
}

export default MasterForm;
