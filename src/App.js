import { useState } from 'react';
import Home from './pages/Home';
import Skills from './pages/Skills';

function App() {
  const [screen, setScreen] = useState('home');

  return (
    <div className="app-container">
      {screen === 'home' && <Home onGoToSkills={() => setScreen('skills')} />}
      {screen === 'skills' && <Skills onBack={() => setScreen('home')} />}
    </div>
  );
}

export default App;
