import React from 'react';
import '../assets/css/styles.css';

const ScoreDisplay = ({ score }) => {
  // Determine the wizard level based on the score
  const getWizardLevel = (points) => {
    if (points < 100) return 'Apprentice';
    if (points < 250) return 'Adept';
    if (points < 500) return 'Journeyman';
    if (points < 1000) return 'Master';
    return 'Grand Master';
  };

  const wizardLevel = getWizardLevel(score);

  return (
    <div className="score-display">
      <div>🏆 Score: <span id="totalScore">{score}</span></div>
      <div>⭐ Level: <span id="wizardLevel">{wizardLevel}</span></div>
    </div>
  );
};

export default ScoreDisplay;