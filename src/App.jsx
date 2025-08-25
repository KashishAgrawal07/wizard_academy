import React, { useState } from 'react';
import Header from './components/Headers';
import Navigation from './components/Navigation';
import PotionBrewing from './components/PotionBrewing';
import ScrollDecoding from './components/ScrollDecoding';
import CrystalBall from './components/CrystalBall';
import FinalExam from './components/FinalExam';
import WelcomeSection from './components/WelcomeSection';
import ScoreDisplay from './components/ScoreDisplay';
import Certificate from './components/Certificate'; // Make sure to import the Certificate component

function App() {
  const [activeSection, setActiveSection] = useState('intro');
  const [totalScore, setTotalScore] = useState(0);

  const handleNavigate = (section) => {
    setActiveSection(section);
  };

  const addScore = (points) => {
    setTotalScore(prevScore => prevScore + points);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'intro':
        return <WelcomeSection />;
      case 'class1':
        return <PotionBrewing addScore={addScore} />;
      case 'class2':
        return <ScrollDecoding addScore={addScore} />;
      case 'class3':
        return <CrystalBall addScore={addScore} />;
      case 'exam':
        return <FinalExam addScore={addScore} />;
      default:
        return <WelcomeSection />;
    }
  };

  return (
    <div className="container">
      <Header />
      <ScoreDisplay score={totalScore} />
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />
      {renderSection()}
    </div>
  );
}

export default App;