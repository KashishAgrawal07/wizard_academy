import React, { useState } from 'react';
import '../assets/css/styles.css';
import headmasterImage from '../assets/images/wizard-headmaster.png'; // Make sure you have this image

const FinalExam = ({ addScore }) => {
  const [examResults, setExamResults] = useState({});
  const [examSubmitted, setExamSubmitted] = useState(false);

  const examQuestions = [
    {
      id: 1,
      message: "I just got accepted to my dream college! This is the best day ever!",
      answer: 'positive'
    },
    {
      id: 2,
      message: "I can't believe they canceled my favorite show. This is so disappointing.",
      answer: 'negative'
    },
    {
      id: 3,
      message: "The meeting is scheduled for 3 PM tomorrow in the conference room.",
      answer: 'neutral'
    },
  ];

  const handleAnswer = (questionId, userChoice) => {
    setExamResults({
      ...examResults,
      [questionId]: userChoice
    });
  };

  const submitExam = () => {
    let correctAnswers = 0;
    examQuestions.forEach(q => {
      if (examResults[q.id] === q.answer) {
        correctAnswers++;
      }
    });

    const finalScore = (correctAnswers / examQuestions.length) * 100;
    addScore(finalScore);
    setExamSubmitted(true);
  };

  return (
    <section id="exam" className="content-section">
      <h2 className="section-title">🎓 Grand Wizard Examination</h2>
      <div className="game-area">
        {!examSubmitted ? (
          <div id="examContent">
            <div style={{ textAlign: 'center' }}>
              <img src={headmasterImage} alt="A powerful headmaster character" className="character-image" />
              <p style={{ fontSize: '1.3rem', marginBottom: '30px', color: 'var(--ink-black)' }}>
                <strong>Headmaster Emotius:</strong> "The time has come to prove your mastery of emotion magic! Complete this final challenge to earn your Sentiment Wizard diploma."
              </p>
            </div>
            <div style={{ background: 'rgba(212, 165, 116, 0.1)', padding: '25px', borderRadius: '15px', margin: '20px 0' }}>
              <h3 style={{ color: 'var(--deep-crimson)', marginBottom: '15px' }}>📋 Final Challenge</h3>
              <p style={{ marginBottom: '15px' }}>Analyze these real-world messages and determine their emotional essence:</p>
              <div id="examQuestions">
                {examQuestions.map(q => (
                  <div key={q.id} className="exam-question" style={{ marginTop: '25px' }}>
                    <p><strong>Message {q.id}:</strong> "{q.message}"</p>
                    <div>
                      <button
                        className={`magical-button ${examResults[q.id] === 'positive' ? 'active' : ''}`}
                        onClick={() => handleAnswer(q.id, 'positive')}
                      >
                        😊 Positive
                      </button>
                      <button
                        className={`magical-button ${examResults[q.id] === 'negative' ? 'active' : ''}`}
                        onClick={() => handleAnswer(q.id, 'negative')}
                      >
                        😢 Negative
                      </button>
                      <button
                        className={`magical-button ${examResults[q.id] === 'neutral' ? 'active' : ''}`}
                        onClick={() => handleAnswer(q.id, 'neutral')}
                      >
                        😐 Neutral
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <button className="magical-button" onClick={submitExam}>Submit Final Exam!</button>
            </div>
          </div>
        ) : (
          <Certificate /> // Render certificate component on exam submission
        )}
      </div>
    </section>
  );
};

export default FinalExam;