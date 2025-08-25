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
    const positiveCount = selectedIngredients.filter(ing => ing.type === 'positive').length;
    const negativeCount = selectedIngredients.filter(ing => ing.type === 'negative').length;

    if (positiveCount > negativeCount) {
      setPotionLiquid(potionPositiveImage);
      setPotionStatus("It's a Positive Potion! A perfect brew!");
      addScore(50); // Add points for correct brewing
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

  return (
    <div className="content-section active">
      <h2 className="section-title">🧪 Emotion Potion Brewing</h2>
      <div className="game-area">
        <div className="cauldron-container">
          <img src={cauldronImage} alt="Cauldron" className="cauldron-image floating" />
          <img src={potionLiquid} alt="Potion Liquid" className="cauldron-image-2" />
          <p id="cauldronStatus">{potionStatus}</p>
        </div>
        <div className="ingredient-container">
          {ingredientsList.map((ing, index) => (
            <button
              key={index}
              className="ingredient"
              onClick={() => handleAddIngredient(ing)}
            >
              {ing.name}
            </button>
          ))}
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