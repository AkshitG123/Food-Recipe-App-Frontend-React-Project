import React from 'react';

const RecipeCard = ({ recipe }) => {
  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/300x200?text=Recipe+Image';
  };

  return (
    <div className="recipe-card">
      
      <div className="recipe-image-container">
        <img 
          src={recipe.image} 
          alt={recipe.name}
          className="recipe-image"
          onError={handleImageError}
        />
      </div>
      
      <div className="recipe-content">

        <h3 className="recipe-name">{recipe.name}</h3>
        
        <div className="recipe-details">
          <div className="recipe-info">
            <span className="info-label"> Prep Time:</span>
            <span className="info-value">{recipe.prepTimeMinutes} min</span>
          </div>
          <div className="recipe-info">
            <span className="info-label"> Cook Time:</span>
            <span className="info-value">{recipe.cookTimeMinutes} min</span>
          </div>
          <div className="recipe-info">
            <span className="info-label"> Servings:</span>
            <span className="info-value">{recipe.servings}</span>
          </div>
          <div className="recipe-info">
            <span className="info-label"> Rating:</span>
            <span className="info-value">{recipe.rating}/5</span>
          </div>
          <div className="recipe-info">
            <span className="info-label"> Difficulty:</span>
            <span className="info-value">{recipe.difficulty}</span>
          </div>
        </div>
        
        <div className="recipe-tags">
          {recipe.tags && recipe.tags.slice(0, 3).map((tag, index) => (
            <span key={index} className="recipe-tag">
              {tag}
            </span>
          ))}
          {recipe.tags && recipe.tags.length > 3 && (
            <span className="recipe-tag">
              +{recipe.tags.length - 3} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;