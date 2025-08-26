import React, { useState } from 'react';
import '../assets/css/styles.css';
import headmasterImage from '../assets/images/wizard-headmaster.png'; 
import Certificate from './Certificate'

const FinalExam = ({ addScore }) => {
  const [examResults, setExamResults] = useState({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [studentName, setStudentName] = useState('');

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
    const name = prompt("Congratulations! Please enter your name for the certificate:");
    if (name && name.trim() !== '') {
      setStudentName(name.trim());
      
      let correctAnswers = 0;
      examQuestions.forEach(q => {
        if (examResults[q.id] === q.answer) {
          correctAnswers++;
        }
      });

      const finalScore = (correctAnswers / examQuestions.length) * 100;
      addScore(finalScore);
      setExamSubmitted(true);
    }
  };

  const resetExam = () => {
    setExamResults({});
    setExamSubmitted(false);
    setStudentName('');
  };

  const allQuestionsAnswered = Object.keys(examResults).length === examQuestions.length;

  return (
    <section id="exam" className="content-section active">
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
                        className={`magical-button ${examResults[q.id] === 'positive' ? 'selected' : ''}`}
                        onClick={() => handleAnswer(q.id, 'positive')}
                        style={{
                          backgroundColor: examResults[q.id] === 'positive' ? '#4CAF50' : '',
                          color: examResults[q.id] === 'positive' ? 'white' : '',
                          transform: examResults[q.id] === 'positive' ? 'scale(1.05)' : 'scale(1)',
                          boxShadow: examResults[q.id] === 'positive' ? '0 4px 8px rgba(76, 175, 80, 0.3)' : ''
                        }}
                      >
                        😊 Positive
                      </button>
                      <button
                        className={`magical-button ${examResults[q.id] === 'negative' ? 'selected' : ''}`}
                        onClick={() => handleAnswer(q.id, 'negative')}
                        style={{
                          backgroundColor: examResults[q.id] === 'negative' ? '#f44336' : '',
                          color: examResults[q.id] === 'negative' ? 'white' : '',
                          transform: examResults[q.id] === 'negative' ? 'scale(1.05)' : 'scale(1)',
                          boxShadow: examResults[q.id] === 'negative' ? '0 4px 8px rgba(244, 67, 54, 0.3)' : ''
                        }}
                      >
                        😢 Negative
                      </button>
                      <button
                        className={`magical-button ${examResults[q.id] === 'neutral' ? 'selected' : ''}`}
                        onClick={() => handleAnswer(q.id, 'neutral')}
                        style={{
                          backgroundColor: examResults[q.id] === 'neutral' ? '#9E9E9E' : '',
                          color: examResults[q.id] === 'neutral' ? 'white' : '',
                          transform: examResults[q.id] === 'neutral' ? 'scale(1.05)' : 'scale(1)',
                          boxShadow: examResults[q.id] === 'neutral' ? '0 4px 8px rgba(158, 158, 158, 0.3)' : ''
                        }}
                      >
                        😐 Neutral
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ marginBottom: '15px', color: allQuestionsAnswered ? 'green' : 'orange' }}>
                Questions answered: {Object.keys(examResults).length}/{examQuestions.length}
              </p>
              <button 
                className="magical-button" 
                onClick={submitExam}
                disabled={!allQuestionsAnswered}
                style={{
                  opacity: allQuestionsAnswered ? 1 : 0.6,
                  cursor: allQuestionsAnswered ? 'pointer' : 'not-allowed'
                }}
              >
                ✨ Submit Final Exam!
              </button>
            </div>
          </div>
        ) : (
          <div>
            <Certificate studentName={studentName} />
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <button className="magical-button" onClick={resetExam}>
                🔄 Take Exam Again
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FinalExam;