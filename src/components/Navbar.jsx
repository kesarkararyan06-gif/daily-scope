import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Sun, Moon, Menu, X, Binoculars } from 'lucide-react';

export default function Navbar() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark" || 
      (!localStorage.getItem("theme") && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/quote', label: 'Daily Quote' },
    { to: '/country', label: 'World Explorer' },
    { to: '/recipe', label: 'Recipes' },
    { to: '/dog', label: 'Dog Finder' },
    { to: '/joke', label: 'Jokes' },
    { to: '/user', label: 'Profiles' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex items-center gap-3 flex-shrink-0 group">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl shadow-md group-hover:scale-105 transition-transform duration-300">
                <Binoculars className="w-5 h-5" />
              </div>
              <span className="font-extrabold tracking-tight text-xl text-gray-900 dark:text-white hidden lg:block transition-colors duration-300">
                DailyScope
              </span>
            </NavLink>
          </div>
          
          <div className="hidden md:flex items-center space-x-2 flex-wrap justify-center overflow-hidden">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => 
                  `px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    isActive 
                    ? 'bg-gray-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            
            <button
              onClick={() => {
                console.log("Toggling theme. Current state:", isDark);
                setIsDark(prev => !prev);
              }}
              className="ml-4 p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 focus:outline-none shadow-sm hover:shadow active:scale-95"
              title="Toggle Theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
          
          <div className="flex items-center md:hidden gap-3">
            <button
              onClick={() => {
                console.log("Toggling theme. Current state:", isDark);
                setIsDark(prev => !prev);
              }}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 transition-all duration-300 shadow-sm active:scale-95"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => 
                  `block px-4 py-3 rounded-xl text-base font-semibold transition-colors duration-300 ${
                    isActive 
                    ? 'bg-blue-50 dark:bg-gray-800 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-gray-700' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
