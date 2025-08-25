import React from 'react';
import '../assets/css/styles.css';
import wizardCharacter from '../assets/images/wizard-intro.png'; // Make sure you have this image

const WelcomeSection = () => {
  return (
    <section id="intro" className="content-section active">
      <h2 className="section-title">Welcome to the Academy, Young Wizard!</h2>
      <div className="game-area">
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img src={wizardCharacter} alt="A wise wizard character" className="character-image" />
        </div>
        <div style={{ textAlign: 'center', fontSize: '1.3rem', lineHeight: '1.8', color: 'var(--ink-black)' }}>
          <p style={{ marginBottom: '20px' }}>
            🌟 <strong>Greetings, aspiring emotion mage!</strong> You have been accepted into the prestigious Sentiment Wizard's Academy, where you will learn the ancient art of understanding feelings hidden within words.
          </p>
          <div style={{ background: 'rgba(212, 165, 116, 0.1)', padding: '25px', borderRadius: '15px', margin: '30px 0' }}>
            <h3 style={{ color: 'var(--deep-crimson)', marginBottom: '15px' }}>📖 Your Magical Journey</h3>
            <p><strong>🧪 Class 1:</strong> Learn to brew emotion potions by identifying magical word ingredients</p>
            <p><strong>📜 Class 2:</strong> Decode ancient scrolls to reveal hidden emotions in text</p>
            <p><strong>🔮 Class 3:</strong> Master the crystal ball to predict how people feel about messages</p>
            <p><strong>🎓 Final Exam:</strong> Combine all your skills to become a certified Sentiment Wizard!</p>
          </div>
          <div style={{ fontSize: '1.1rem', color: 'var(--stone-gray)' }}>
            <p>💫 <em>Remember: Every word carries emotion, every sentence tells a story, and every text reveals the writer's heart.</em></p>
            <p style={{ marginTop: '15px' }}>
              Ready to begin your magical education? Click on **Potion Brewing** to start your first class!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;