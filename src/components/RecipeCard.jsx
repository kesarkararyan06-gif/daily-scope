import React, { useState } from 'react';
import Card from './Card';
import { ChefHat, RefreshCw, Search, Utensils, PlayCircle } from 'lucide-react';

export default function RecipeCard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchRecipe = async (e) => {
    e?.preventDefault();
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`);
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      
      if (data.meals && data.meals.length > 0) {
        setRecipe(data.meals[0]); // Pick first match
      } else {
        setError('No recipe found for that search.');
        setRecipe(null);
      }
    } catch (err) {
      console.error("Recipe API Error:", err);
      setError('Could not fetch recipe right now.');
      setRecipe(null);
    } finally {
      setLoading(false);
    }
  };

  const getIngredients = () => {
    if (!recipe) return [];
    let ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe['strIngredient' + i];
      const measure = recipe['strMeasure' + i];
      if (ingredient && ingredient.trim() !== '') {
        ingredients.push({ ingredient, measure });
      }
    }
    return ingredients;
  };

  return (
    <Card title="Recipe Finder" icon={ChefHat}>
      <div className="w-full flex flex-col items-center">
        <form onSubmit={fetchRecipe} className="flex gap-3 mb-8 w-full max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search for a meal (e.g. Chicken)..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors text-black dark:text-white placeholder:text-gray-400 shadow-sm"
            />
          </div>
          <button 
            type="submit"
            className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-3 rounded-lg font-medium transition-colors shadow-sm focus:ring-2 focus:ring-orange-500"
          >
            Search
          </button>
        </form>

        {loading ? (
          <div className="flex flex-col items-center justify-center text-orange-500 animate-pulse w-full min-h-[300px]">
            <RefreshCw className="w-8 h-8 animate-spin mb-3" />
            <p className="font-medium text-gray-500 dark:text-gray-400">Cooking something up...</p>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center text-red-500 font-medium min-h-[300px]">{error}</div>
        ) : !recipe ? (
          <div className="flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 min-h-[250px] italic">
            Search for a meal to see its recipe.
          </div>
        ) : (
          <div className="w-full flex-1 flex flex-col items-center h-full mx-auto animate-in fade-in zoom-in-95 duration-300">
            <div className="w-full rounded-xl overflow-hidden shadow-md mb-6 bg-gray-100 dark:bg-gray-800 relative group aspect-video lg:aspect-[21/9]">
              <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-md">{recipe.strMeal}</h3>
                <p className="text-md md:text-lg font-medium text-orange-300 drop-shadow flex items-center gap-2">
                  <Utensils className="w-4 h-4" />
                  {recipe.strArea} {recipe.strCategory}
                </p>
              </div>
            </div>

            <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 flex-1">
              <div className="lg:col-span-1 bg-gray-50 dark:bg-gray-800/80 rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-sm">
                <h4 className="font-bold text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-3 flex items-center gap-2 text-lg">
                  <Utensils className="w-5 h-5 text-orange-500" /> Ingredients
                </h4>
                <ul className="text-sm space-y-2">
                  {getIngredients().map((item, idx) => (
                    <li key={idx} className="flex justify-between items-start border-b border-gray-100 dark:border-gray-700/50 pb-2 last:border-0 text-gray-700 dark:text-gray-300">
                      <span className="font-medium mr-2 text-gray-900 dark:text-gray-100">{item.ingredient}</span>
                      <span className="text-gray-500 dark:text-gray-400 text-xs text-right mt-0.5">{item.measure}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="lg:col-span-2 bg-gray-50 dark:bg-gray-800/80 rounded-xl p-5 md:p-8 border border-gray-200 dark:border-gray-700 shadow-sm">
                <h4 className="font-bold text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-3 text-lg flex justify-between items-center">
                  <span>Instructions</span>
                  {recipe.strYoutube && (
                    <a 
                      href={recipe.strYoutube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50 transition-colors text-xs shadow-sm"
                      title="Watch on YouTube"
                    >
                      <PlayCircle className="w-4 h-4" /> Watch Video
                    </a>
                  )}
                </h4>
                <p className="text-base text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed font-serif">
                  {recipe.strInstructions}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
