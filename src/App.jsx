import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import DogFinder from './components/DogFinder';
import JokeGenerator from './components/JokeGenerator';
import RandomUser from './components/RandomUser';
import QuoteCard from './components/QuoteCard';
import CountryExplorer from './components/CountryExplorer';
import RecipeCard from './components/RecipeCard';

function App() {
  return (
    <Router>
      <div className="min-h-screen font-sans bg-gray-50 dark:bg-gray-900 transition-colors duration-300 flex flex-col">
        <Navbar />
        <main className="flex-grow w-full p-4 md:p-6 lg:p-8 flex flex-col items-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col items-center">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dog" element={<div className="w-full max-w-2xl"><DogFinder /></div>} />
              <Route path="/joke" element={<div className="w-full max-w-2xl"><JokeGenerator /></div>} />
              <Route path="/user" element={<div className="w-full max-w-2xl"><RandomUser /></div>} />
              <Route path="/quote" element={<div className="w-full max-w-2xl"><QuoteCard /></div>} />
              <Route path="/country" element={<div className="w-full max-w-4xl"><CountryExplorer /></div>} />
              <Route path="/recipe" element={<div className="w-full max-w-4xl"><RecipeCard /></div>} />
            </Routes>
          </div>
        </main>
        
        <footer className="py-6 text-center text-sm font-medium text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300 mt-auto">
          Built with React, Vite, Tailwind CSS & React Router
        </footer>
      </div>
    </Router>
  );
}

export default App;
