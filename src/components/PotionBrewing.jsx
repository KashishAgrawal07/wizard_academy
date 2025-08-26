import React, { useState } from 'react';
import '../assets/css/styles.css';
import cauldronImage from '../assets/images/cauldron.png';
import potionNeutralImage from '../assets/images/potion-neutral.png';
import potionPositiveImage from '../assets/images/potion-positive.png';
import potionNegativeImage from '../assets/images/potion-negative.png';

const PotionBrewing = ({ addScore }) => {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [potionStatus, setPotionStatus] = useState("Select ingredients to begin brewing...");
  const [potionLiquid, setPotionLiquid] = useState(potionNeutralImage);

  const ingredientsList = [
    { name: 'Happy', type: 'positive' },
    { name: 'Sad', type: 'negative' },
    { name: 'Excited', type: 'positive' },
    { name: 'Angry', type: 'negative' },
    { name: 'Wonderful', type: 'positive' },
    { name: 'Terrible', type: 'negative' },
  ];

  const handleAddIngredient = (ingredient) => {
    setSelectedIngredients([...selectedIngredients, ingredient]);
  };

  const brewPotion = () => {
    if (selectedIngredients.length === 0) {
      setPotionStatus("Please add some ingredients first!");
      return;
    }

    const positiveCount = selectedIngredients.filter(ing => ing.type === 'positive').length;
    const negativeCount = selectedIngredients.filter(ing => ing.type === 'negative').length;

    if (positiveCount > negativeCount) {
      setPotionLiquid(potionPositiveImage);
      setPotionStatus("It's a Positive Potion! A perfect brew!");
      addScore(50);
    } else if (negativeCount > positiveCount) {
      setPotionLiquid(potionNegativeImage);
      setPotionStatus("It's a Negative Potion! Handle with care!");
      addScore(50);
    } else {
      setPotionLiquid(potionNeutralImage);
      setPotionStatus("It's a Neutral Potion. Try adding more emotion!");
    }
  };

  const resetPotion = () => {
    setSelectedIngredients([]);
    setPotionLiquid(potionNeutralImage);
    setPotionStatus("Select ingredients to begin brewing...");
  };

  const getIngredientCount = (ingredientName) => {
    return selectedIngredients.filter(ing => ing.name === ingredientName).length;
  };

  return (
    <div className="content-section active">
      <h2 className="section-title">🧪 Emotion Potion Brewing</h2>
      <div className="game-area">
        <div className="cauldron-container">
          <img 
            src={cauldronImage} 
            alt="Cauldron" 
            className="cauldron-image floating" 
            style={{
              mixBlendMode: 'multiply',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
            }}
          />
          <img src={potionLiquid} alt="Potion Liquid" className="cauldron-image-2" />
          <p id="cauldronStatus">{potionStatus}</p>
        </div>
        <div className="ingredient-container">
          {ingredientsList.map((ing, index) => {
            const count = getIngredientCount(ing.name);
            return (
              <button
                key={index}
                className={`ingredient ${count > 0 ? 'selected' : ''}`}
                onClick={() => handleAddIngredient(ing)}
                style={{
                  opacity: count > 0 ? 0.7 : 1,
                  transform: count > 0 ? 'scale(0.95)' : 'scale(1)',
                  border: count > 0 ? '2px solid #4CAF50' : '2px solid transparent',
                  backgroundColor: count > 0 ? '#e8f5e8' : ''
                }}
              >
                {ing.name} {count > 0 && `(${count})`}
              </button>
            );
          })}
        </div>
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <div style={{ marginBottom: '15px', fontSize: '1.1rem' }}>
            <strong>Selected Ingredients:</strong> {selectedIngredients.length > 0 ? selectedIngredients.map(ing => ing.name).join(', ') : 'None'}
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <button className="magical-button" onClick={brewPotion}>🌟 Brew Magic Potion!</button>
          <button className="magical-button" onClick={resetPotion}>🔄 Reset Cauldron</button>
        </div>
      </div>
    </div>
  );
};

export default PotionBrewing;