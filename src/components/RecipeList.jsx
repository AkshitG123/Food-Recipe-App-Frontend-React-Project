import React from 'react';
import RecipeCard from './RecipeCard';

const RecipeList = ({ recipes, loading, error, onRetry }) => {
  if (loading) {
    return (
      <div className="recipe-list">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="recipe-list">
        <div className="container">
          <div className="error-container">
            <h2>Oops! Something went wrong</h2>
            <p className="error-message">{error}</p>
            <button className="retry-button" onClick={onRetry}>
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!recipes || recipes.length === 0) {
    return (
      <div className="recipe-list">
        <div className="container">
          <div className="error-container">
            <h2>No recipes found</h2>
            <p className="error-message">We couldn't find any recipes to display.</p>
            <button className="retry-button" onClick={onRetry}>
              Refresh
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="recipe-list">
      <div className="container">
        <h2 className="section-title">
          Featured Recipes ({recipes.length})
        </h2>
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecipeList;