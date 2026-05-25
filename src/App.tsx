import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MissionMap from './pages/MissionMap';
import BattleRoom from './pages/BattleRoom';
import Report from './pages/Report';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-neo-bg">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<MissionMap />} />
          <Route path="/battle" element={<BattleRoom />} />
          <Route path="/report" element={<Report />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
