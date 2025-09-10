import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ParticleBackground from './components/ParticleBackground';
import LandingPage from './pages/LandingPage';
import OnboardingPage from './pages/OnboardingPage';

function App() {
  return (
    <div className="min-h-screen particles-bg text-white">
      <ParticleBackground />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
      </Routes>
    </div>
  );
}

export default App;