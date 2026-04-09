import React, { useState, useEffect } from 'react';
import Card from './Card';
import { Quote, RefreshCw, Copy, Check, Star, StarOff } from 'lucide-react';

export default function QuoteCard() {
  const [quoteData, setQuoteData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fav_quotes')) || [];
    } catch {
      return [];
    }
  });

  const fetchQuote = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('https://api.allorigins.win/raw?url=https://zenquotes.io/api/random');
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      
      if (data && data.length > 0) {
        setQuoteData({ text: data[0]?.q, author: data[0]?.a, id: data[0]?.q });
      } else {
        throw new Error('Invalid format');
      }
    } catch (err) {
      console.error("Quote API Error:", err);
      setError('Failed to load quote');
      setQuoteData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  useEffect(() => {
    localStorage.setItem('fav_quotes', JSON.stringify(favorites));
  }, [favorites]);

  const copyText = () => {
    if (!quoteData) return;
    navigator.clipboard.writeText(`"${quoteData?.text}" — ${quoteData?.author}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFavorite = () => {
    if (!quoteData) return;
    const isFav = favorites.find(q => q.id === quoteData?.id);
    if (isFav) {
      setFavorites(favorites.filter(q => q.id !== quoteData?.id));
    } else {
      setFavorites([...favorites, quoteData]);
    }
  };

  const isFavorite = quoteData ? favorites.some(q => q.id === quoteData?.id) : false;

  return (
    <Card title="Daily Quote" icon={Quote}>
      {loading ? (
        <div className="flex flex-col items-center justify-center text-teal-500 animate-pulse w-full min-h-[220px]">
          <RefreshCw className="w-8 h-8 animate-spin mb-3" />
          <p className="font-medium text-gray-500 dark:text-gray-400">Loading...</p>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center text-red-500 font-medium min-h-[220px] text-center px-4">
          <p>{error}</p>
          <button onClick={fetchQuote} className="mt-4 text-sm bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors">Try again</button>
        </div>
      ) : quoteData ? (
        <div className="flex flex-col items-center justify-between w-full h-full min-h-[220px]">
          <div className="flex-1 flex flex-col justify-center text-center px-4 w-full relative">
            <Quote className="absolute top-0 left-0 w-8 h-8 text-gray-200 dark:text-gray-700/50 -translate-x-2 -translate-y-2 opacity-30 z-0" />
            <blockquote className="text-2xl font-serif font-medium text-gray-800 dark:text-gray-100 leading-relaxed z-10 italic mb-6 shadow-sm">
              "{quoteData?.text}"
            </blockquote>
            <p className="text-md text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest relative z-10">
              — {quoteData?.author}
            </p>
          </div>

          <div className="flex gap-3 w-full mt-8 justify-center">
            <button 
              onClick={fetchQuote}
              className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-medium transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 text-sm flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> New Quote
            </button>
            
            <button 
              onClick={copyText}
              className={`p-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 ${copied ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
              title="Copy Quote"
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            </button>
            
            <button 
              onClick={toggleFavorite}
              className={`p-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center ${isFavorite ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/40' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
              title={isFavorite ? "Remove from Favorites" : "Save to Favorites"}
            >
              {isFavorite ? <Star className="w-5 h-5 fill-current" /> : <StarOff className="w-5 h-5" />}
            </button>
          </div>
        </div>
      ) : null}
    </Card>
  );
}
