import React, { useState, useEffect } from 'react';
import './App.css';

import Header from './components/Header';
import RecipeList from './components/RecipeList';
import Footer from './components/Footer';

const App = () => {

  const [recipes, setRecipes] = useState([]);
  
  const [loading, setLoading] = useState(true);
  
  const [error, setError] = useState(null);

  const fetchRecipes = async () => {
    try {

      setLoading(true);
      setError(null);
      
      const response = await fetch('https://dummyjson.com/recipes?limit=110&skip=0');
      
      if (!response.ok) {
        throw new Error('Failed to fetch recipes');
      }
      
      const data = await response.json();
      
      setRecipes(data.recipes);
      console.log('Successfully fetched', data.recipes.length, 'recipes');
      
    } 
    
    catch (error) {
      console.error('Error fetching recipes:', error);
      setError(error.message);
    } 
    
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []); 

  return (
    <div className="app">
      <Header />
      
      <RecipeList 
        recipes={recipes} 
        loading={loading} 
        error={error}
        onRetry={fetchRecipes}
      />
      
      <Footer />
    </div>
  );
};

export default App;