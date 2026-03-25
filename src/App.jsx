import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Homescreen from './pages/Homescreen';
import Wizard from './components/CreateTournamentWizard/Wizard';
import OrganizerDashboard from './pages/OrganizerDashboard';
import MasterForm from './pages/Registration/MasterForm';
import PlayerInvite from './pages/Registration/PlayerInvite';
import CaptainDashboard from './pages/Registration/CaptainDashboard';
import './index.css';

function AppRoutes() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Homescreen onStartCreate={() => navigate('/create')} onGoDashboard={() => navigate('/dashboard')} />} />
        <Route path="/create" element={<Wizard onCancel={() => navigate('/')} onComplete={() => navigate('/dashboard')} />} />
        <Route path="/dashboard" element={<OrganizerDashboard />} />
        <Route path="/master-register/:tournamentId" element={<MasterForm />} />
        <Route path="/invite/:teamId" element={<PlayerInvite />} />
        <Route path="/captain/:teamId" element={<CaptainDashboard />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
