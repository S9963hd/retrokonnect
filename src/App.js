import './App.css';
import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Main from './pages/Main';
import GameDescription from './pages/GameDescription';

function App() {
  return (
    <div>
      <Navigation />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/game/:gameId" element={<GameDescription />} /> {/* gameId will be the game name */}
        <Route path="/about" element={<div>About Page</div>} />
      </Routes>
    </div>
  );
}

export default App;
