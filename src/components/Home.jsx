import React from 'react';
import { Link } from 'react-router-dom';
import { Dog, Smile, User, Quote, Globe, ChefHat } from 'lucide-react';

export default function Home() {
  const apis = [
    { title: 'Dog Finder', path: '/dog', icon: Dog, desc: 'Fetch random dog breeds & pictures', color: 'text-blue-500' },
    { title: 'Joke Generator', path: '/joke', icon: Smile, desc: 'Random jokes with punchlines', color: 'text-indigo-500' },
    { title: 'Random User', path: '/user', icon: User, desc: 'Generate complete fake profiles', color: 'text-green-500' },
    { title: 'Daily Quote', path: '/quote', icon: Quote, desc: 'Inspirational quotes from ZenQuotes', color: 'text-teal-500' },
    { title: 'Country Explorer', path: '/country', icon: Globe, desc: 'Search demographics via RestCountries', color: 'text-cyan-500' },
    { title: 'Recipe Finder', path: '/recipe', icon: ChefHat, desc: 'Search culinary recipes via MealDB', color: 'text-orange-500' },
  ];

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center p-4 py-8 lg:py-16 transition-colors duration-300">
      <div className="text-center mb-14 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white tracking-tight mb-4 drop-shadow-sm">
          DailyScope
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto transition-colors duration-300 px-4 font-medium leading-relaxed">
          A smart dashboard to explore quotes, discover recipes, and learn about the world — all in one place.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto w-full">
        {apis.map((api, idx) => (
          <Link 
            key={api.path} 
            to={api.path}
            className="group flex flex-col items-center text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] border border-transparent dark:border-gray-700 hover:border-blue-100 dark:hover:border-gray-600 animate-in zoom-in-95"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className={`p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 mb-5 group-hover:-translate-y-1 transition-transform duration-300 ${api.color}`}>
              <api.icon className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300">{api.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base transition-colors duration-300 leading-relaxed">{api.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
