import React, { useState } from 'react';
import '../assets/css/styles.css';
import scrollWiseImage from '../assets/images/wizard-scroll.png'; // Make sure you have this image

const ScrollDecoding = ({ addScore }) => {
  const [scrollWords, setScrollWords] = useState([
    { text: 'I', type: 'neutral', userType: null },
    { text: 'am', type: 'neutral', userType: null },
    { text: 'absolutely', type: 'positive', userType: null },
    { text: 'thrilled', type: 'positive', userType: null },
    { text: 'about', type: 'neutral', userType: null },
    { text: 'this', type: 'neutral', userType: null },
    { text: 'amazing', type: 'positive', userType: null },
    { text: 'magical', type: 'positive', userType: null },
    { text: 'adventure', type: 'neutral', userType: null },
    { text: 'ahead!', type: 'neutral', userType: null },
  ]);
  const [selectedWordIndex, setSelectedWordIndex] = useState(null);
  const [resultMessage, setResultMessage] = useState('');

  const handleWordClick = (index) => {
    setSelectedWordIndex(index);
  };

  const handleSetEmotion = (emotion) => {
    if (selectedWordIndex !== null) {
      const newWords = [...scrollWords];
      newWords[selectedWordIndex].userType = emotion;
      setScrollWords(newWords);
      setSelectedWordIndex(null);
    }
  };

  const decodeScroll = () => {
    let correctCount = 0;
    let totalCount = 0;
    
    // Check all words that have a user-assigned type
    const wordsWithUserType = scrollWords.filter(word => word.userType !== null);
    totalCount = wordsWithUserType.length;

    if (totalCount === 0) {
      setResultMessage("Please classify some words before decoding the scroll!");
      return;
    }

    wordsWithUserType.forEach(word => {
      if (word.userType === word.type) {
        correctCount++;
      }
    });

    const score = correctCount / totalCount;
    if (score > 0.8) {
        setResultMessage(`Excellent! You correctly identified the emotions of ${correctCount} out of ${totalCount} words. You're a true emotion detective!`);
        addScore(100);
    } else if (score > 0.5) {
        setResultMessage(`Good effort! You correctly identified ${correctCount} out of ${totalCount} words. Keep practicing to improve your skills.`);
        addScore(50);
    } else {
        setResultMessage(`Hmm, you got ${correctCount} out of ${totalCount} words correct. The scroll's magic is still a mystery. Try again!`);
    }
  };

  const resetScroll = () => {
    setScrollWords(scrollWords.map(word => ({ ...word, userType: null })));
    setResultMessage('');
    setSelectedWordIndex(null);
  };

  return (
    <section id="class2" className="content-section active">
      <h2 className="section-title">📜 Ancient Scroll Decoding</h2>
      <div className="game-area">
        <div style={{ textAlign: 'center' }}>
          <img src={scrollWiseImage} alt="A wise, scholarly wizard" className="character-image" />
          <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: 'var(--ink-black)' }}>
            <strong>Professor Scrollwise:</strong> "These ancient scrolls contain hidden emotions! Click on words to reveal their emotional magic. Green for positive, red for negative, gray for neutral."
          </p>
        </div>
        <div className="scroll-container">
          <div className="scroll-text" id="scrollText">
            {scrollWords.map((word, index) => (
              <span
                key={index}
                className={`word ${word.userType ? word.userType : ''} ${selectedWordIndex === index ? 'selected' : ''}`}
                onClick={() => handleWordClick(index)}
              >
                {word.text}
              </span>
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'center', margin: '20px 0' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--ink-black)', marginBottom: '15px' }}>
            {selectedWordIndex !== null 
              ? `Click the emotional category for "${scrollWords[selectedWordIndex].text}":`
              : 'Click on a word above to classify its emotion:'
            }
          </p>
          <button 
            className="magical-button" 
            onClick={() => handleSetEmotion('positive')}
            disabled={selectedWordIndex === null}
          >
            💚 Positive
          </button>
          <button 
            className="magical-button" 
            onClick={() => handleSetEmotion('negative')}
            disabled={selectedWordIndex === null}
          >
            ❤️ Negative
          </button>
          <button 
            className="magical-button" 
            onClick={() => handleSetEmotion('neutral')}
            disabled={selectedWordIndex === null}
          >
            🤍 Neutral
          </button>
        </div>
        <div style={{ textAlign: 'center' }}>
          <button className="magical-button" onClick={decodeScroll}>🔍 Decode Scroll Magic!</button>
          <button className="magical-button" onClick={resetScroll}>🔄 Reset Scroll</button>
        </div>
        {resultMessage && (
          <div className="result-container" style={{ display: 'block', marginTop: '20px' }}>
            <p style={{ textAlign: 'center', fontSize: '1.1rem', color: 'var(--deep-crimson)' }}>
              {resultMessage}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ScrollDecoding;