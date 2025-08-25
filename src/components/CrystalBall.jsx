import React, { useState } from 'react';
import '../assets/css/styles.css';
import crystalBallImage from '../assets/images/crystal-ball.png';
import visionPositive from '../assets/images/vision-positive.png';
import visionNegative from '../assets/images/vision-negative.png';
import visionNeutral from '../assets/images/vision-neutral.png';
import crystalSeerImage from '../assets/images/wizard-seer.png'; // Make sure you have this image

const CrystalBall = ({ addScore }) => {
  const [inputText, setInputText] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const consultCrystalBall = async () => {
    if (!inputText) {
      alert("Please enter a message to analyze!");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const response = await fetch('http://127.0.0.1:5000/analyze_sentiment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();
      setAnalysisResult(data);
      setIsAnalyzing(false);

      // Add score for analysis (you can make this more complex)
      addScore(50);

    } catch (error) {
      console.error('Error:', error);
      setIsAnalyzing(false);
      setAnalysisResult({ error: "An ancient spell failed. Please try again later." });
    }
  };

  const clearVision = () => {
    setInputText('');
    setAnalysisResult(null);
  };

  const getIndicatorPosition = () => {
    if (!analysisResult || !analysisResult.scores) return '0%';
    const compoundScore = analysisResult.scores.compound;
    return `calc(${(compoundScore + 1) / 2 * 100}% - 20px)`;
  };

  const getResultImage = () => {
    if (!analysisResult) return '';
    switch (analysisResult.sentiment) {
      case 'positive': return visionPositive;
      case 'negative': return visionNegative;
      default: return visionNeutral;
    }
  };

  return (
    <section id="class3" className="content-section">
      <h2 className="section-title">🔮 Crystal Ball Predictions</h2>
      <div className="game-area">
        <div style={{ textAlign: 'center' }}>
          <img src={crystalSeerImage} alt="A mystical, cloaked figure" className="character-image" />
          <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: 'var(--ink-black)' }}>
            <strong>Professor Crystalseer:</strong> "Gaze into the crystal ball to reveal the true emotions hidden in any message..."
          </p>
        </div>
        <div className="crystal-ball-container">
          <img src={crystalBallImage} alt="A mystical crystal ball" className={`crystal-ball-image floating ${isAnalyzing ? 'analyzing' : ''}`} />
          {analysisResult && (
            <img src={getResultImage()} alt="A vision in the crystal ball" className="crystal-ball-result-image active" />
          )}
        </div>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <textarea
            id="crystalInput"
            className="text-input"
            placeholder="Enter any message to analyze its emotional magic..."
            rows="3"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          ></textarea>
        </div>
        <div style={{ textAlign: 'center' }}>
          <button className="magical-button" onClick={consultCrystalBall} disabled={isAnalyzing}>
            ✨ Consult Crystal Ball
          </button>
          <button className="magical-button" onClick={clearVision}>🔄 Clear Vision</button>
        </div>
        {analysisResult && (
          <div className="result-container" style={{ display: 'block' }}>
            <h3 style={{ color: 'var(--deep-crimson)', textAlign: 'center', marginBottom: '20px' }}>
              🔮 The Crystal Ball Reveals...
            </h3>
            {analysisResult.error ? (
              <p style={{ color: 'red', textAlign: 'center' }}>{analysisResult.error}</p>
            ) : (
              <>
                <div className="sentiment-meter">
                  <div className="sentiment-indicator" style={{ left: getIndicatorPosition() }}></div>
                </div>
                <div id="sentimentAnalysis">
                  <p>Overall Sentiment: <strong>{analysisResult.sentiment}</strong></p>
                  <p>Positive Score: {Math.round(analysisResult.scores.positive * 100)}%</p>
                  <p>Neutral Score: {Math.round(analysisResult.scores.neutral * 100)}%</p>
                  <p>Negative Score: {Math.round(analysisResult.scores.negative * 100)}%</p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default CrystalBall;