import './App.css';

import {Routes,Route} from 'react-router-dom';

import Navigation from './components/Navigation';

import Main from './pages/Main';



function App() {
  return (
    <div>
      <Navigation />
      <Routes>
        <Route path='/' element={<Main/>} />
        <Route path='/about' element={<div>About Page</div>} />
      </Routes>
    </div>
  );
}

export default App;
