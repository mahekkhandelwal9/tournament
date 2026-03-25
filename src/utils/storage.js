const DB_KEY = 'xplode_db';

const getDb = () => {
  const db = localStorage.getItem(DB_KEY);
  if (db) return JSON.parse(db);
  return { tournaments: [], teams: [] };
};

const saveDb = (db) => localStorage.setItem(DB_KEY, JSON.stringify(db));

// --- Tournaments ---
export const saveTournament = (t) => {
  const db = getDb();
  const id = `XPL-${Math.floor(Math.random() * 90000) + 10000}`;
  const newT = { ...t, id };
  db.tournaments.push(newT);
  saveDb(db);
  return newT;
};

export const getTournaments = () => getDb().tournaments;

export const getTournament = (id) => getDb().tournaments.find(t => t.id === id);

// --- Teams & Escrow ---
export const saveTeam = (teamData) => {
  const db = getDb();
  const id = `TEAM-${Math.floor(Math.random() * 900000) + 100000}`;
  const newTeam = { 
    ...teamData, 
    id, 
    players: [], 
    status: 'Interested', // Interested -> Filling -> Confirmed
    fundsCollected: 0
  };
  db.teams.push(newTeam);
  saveDb(db);
  return newTeam;
};

export const getTeams = (tournamentId) => getDb().teams.filter(t => t.tournamentId === tournamentId);

export const getTeam = (id) => getDb().teams.find(t => t.id === id);

export const updateTeam = (id, updates) => {
  const db = getDb();
  const index = db.teams.findIndex(t => t.id === id);
  if (index !== -1) {
    db.teams[index] = { ...db.teams[index], ...updates };
    saveDb(db);
    return db.teams[index];
  }
  return null;
};

// --- Players ---
export const addPlayerToTeam = (teamId, player) => {
  const db = getDb();
  const team = db.teams.find(t => t.id === teamId);
  if (team) {
    player.id = `PLYR-${Math.floor(Math.random() * 90000) + 10000}`;
    team.players.push(player);
    
    // Auto-update escrow funds
    if (player.hasPaid) {
       team.fundsCollected += Number(player.amountPaid || 0);
    }
    
    // Update status mapping
    if (team.status === 'Interested' && team.players.length > 0) {
      team.status = 'Filling';
    }
    
    saveDb(db);
    return team;
  }
  return null;
};
