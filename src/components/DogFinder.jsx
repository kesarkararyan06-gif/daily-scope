import React, { useState, useEffect } from 'react';
import Card from './Card';
import { Dog, Copy, Check, RefreshCw } from 'lucide-react';

export default function DogFinder() {
  const [dogUrl, setDogUrl] = useState('');
  const [breed, setBreed] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const fetchDog = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('https://dog.ceo/api/breeds/image/random');
      if (!res.ok) throw new Error('Failed to fetch dog');
      const data = await res.json();
      setDogUrl(data.message);
      
      // Extract breed from URL (format: https://images.dog.ceo/breeds/hound-english/n02089973_1.jpg)
      const parts = data.message.split('/');
      const breedPart = parts[parts.indexOf('breeds') + 1];
      // Format breed string sensibly (e.g. "hound-english" -> "English Hound")
      const formattedBreed = breedPart.split('-').reverse().map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      setBreed(formattedBreed);
    } catch (err) {
      setError('Failed to fetch dog image. Try again!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDog();
  }, []);

  const copyUrl = () => {
    navigator.clipboard.writeText(dogUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card title="Dog Finder" icon={Dog}>
      {loading ? (
        <div className="flex flex-col items-center justify-center text-blue-500 animate-pulse w-full h-48">
          <RefreshCw className="w-8 h-8 animate-spin mb-3" />
          <p className="font-medium text-slate-500 dark:text-slate-400">Finding a good boy...</p>
        </div>
      ) : error ? (
        <div className="flex items-center justify-center text-red-500 font-medium h-48">{error}</div>
      ) : (
        <div className="flex flex-col items-center w-full">
          <div className="relative w-full max-w-[260px] h-48 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 mb-5 group bg-slate-100 dark:bg-slate-700/50">
            <img src={dogUrl} alt={breed} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-3">
              <span className="text-white font-medium px-3 text-center drop-shadow-md">{breed}</span>
            </div>
          </div>
          
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-5 font-medium capitalize">
            Breed: <span className="text-slate-900 dark:text-white font-bold ml-1">{breed}</span>
          </p>

          <div className="flex gap-3 w-full max-w-[260px]">
            <button 
              onClick={fetchDog}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors shadow-sm active:scale-95 text-sm flex items-center justify-center"
            >
              Get Dog
            </button>
            <button 
              onClick={copyUrl}
              className={`p-2.5 rounded-lg border transition-all shadow-sm active:scale-95 ${copied ? 'bg-emerald-100 border-emerald-300 text-emerald-700 dark:bg-emerald-900/40 dark:border-emerald-800/80 dark:text-emerald-400' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
              title="Copy Image URL"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}
