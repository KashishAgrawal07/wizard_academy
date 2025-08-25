import React from 'react';
import '../assets/css/styles.css';

const Navigation = ({ activeSection, onNavigate }) => {
  return (
    <nav className="nav-container">
      <button
        className={`nav-item ${activeSection === 'intro' ? 'active' : ''}`}
        onClick={() => onNavigate('intro')}
      >
        📚 Welcome
      </button>
      <button
        className={`nav-item ${activeSection === 'class1' ? 'active' : ''}`}
        onClick={() => onNavigate('class1')}
      >
        🧪 Potion Brewing
      </button>
      <button
        className={`nav-item ${activeSection === 'class2' ? 'active' : ''}`}
        onClick={() => onNavigate('class2')}
      >
        📜 Scroll Decoding
      </button>
      <button
        className={`nav-item ${activeSection === 'class3' ? 'active' : ''}`}
        onClick={() => onNavigate('class3')}
      >
        🔮 Crystal Ball
      </button>
      <button
        className={`nav-item ${activeSection === 'exam' ? 'active' : ''}`}
        onClick={() => onNavigate('exam')}
      >
        🎓 Final Exam
      </button>
    </nav>
  );
};

export default Navigation;