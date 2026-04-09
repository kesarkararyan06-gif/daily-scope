import React, { useState, useEffect } from 'react';
import Card from './Card';
import { Smile, RefreshCw } from 'lucide-react';

export default function JokeGenerator() {
  const [jokeData, setJokeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJoke = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('https://icanhazdadjoke.com/', {
        headers: {
          Accept: "application/json"
        }
      });
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      setJokeData(data);
    } catch (err) {
      console.error("Joke API Error:", err);
      setError('Failed to load joke');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <Card title="Joke Generator" icon={Smile}>
      {loading ? (
        <div className="flex flex-col items-center justify-center text-indigo-500 animate-pulse w-full min-h-[160px]">
          <RefreshCw className="w-8 h-8 animate-spin mb-3" />
          <p className="font-medium text-gray-500 dark:text-gray-400">Loading...</p>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center text-red-500 font-medium min-h-[160px] text-center px-4">
          <p>{error}</p>
          <button onClick={fetchJoke} className="mt-4 text-sm bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors">Try again</button>
        </div>
      ) : jokeData ? (
        <div className="flex flex-col flex-1 w-full justify-between h-full text-center min-h-[160px]">
          <div className="flex-grow flex flex-col justify-center mb-8 max-w-lg mx-auto w-full">
            <p className="text-xl md:text-2xl font-medium text-gray-800 dark:text-gray-100 leading-relaxed px-2">
              "{jokeData?.joke}" 🤣
            </p>
          </div>
          
          <button 
            onClick={fetchJoke}
            className="w-full max-w-[200px] mx-auto bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 py-3 px-6 text-sm flex items-center justify-center gap-2 mt-auto"
          >
            <RefreshCw className="w-4 h-4" /> Next Joke
          </button>
        </div>
      ) : null}
    </Card>
  );
}
