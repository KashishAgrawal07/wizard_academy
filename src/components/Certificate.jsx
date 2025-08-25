import React from 'react';
import '../assets/css/styles.css';
import diplomaSeal from '../assets/images/diploma-seal.png'; // Make sure you have this image

const Certificate = () => {
  // You would likely pass the student's name and final score as props here
  const studentName = "Your Name";

  return (
    <div id="certificateSection" className="content-section" style={{ display: 'block' }}>
      <h2 className="section-title">🎉 You Did It!</h2>
      <div className="certificate">
        <div style={{ textAlign: 'center' }}>
          <img src={diplomaSeal} alt="A golden seal or emblem" style={{ width: '100px', marginBottom: '20px' }} />
          <h3 className="certificate-title">Certificate of Mastery</h3>
          <p style={{ fontSize: '1.5rem', color: 'var(--ink-black)' }}>Awarded to</p>
          <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.2rem', color: 'var(--deep-crimson)', margin: '10px 0' }}>{studentName}</h1>
          <p style={{ fontSize: '1.3rem', color: 'var(--ink-black)' }}>For the successful completion of the Grand Wizard Examination.</p>
          <p style={{ fontSize: '1.1rem', marginTop: '20px', color: 'var(--stone-gray)' }}>
            By the authority of the Headmaster of Sentiment Wizard's Academy.
          </p>
          <div style={{ marginTop: '30px' }}>
            {/* You could add a signature image here */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;