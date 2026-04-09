import React from 'react';

export default function Card({ title, children, icon: Icon }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg transform hover:scale-[1.02] flex flex-col transition-all duration-300 w-full mb-6 relative overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/80 flex items-center gap-3 transition-colors duration-300 z-10 relative">
        {Icon && (
          <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded-xl">
            <Icon className="w-5 h-5 text-indigo-500" />
          </div>
        )}
        <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">{title}</h2>
      </div>
      <div className="p-6 md:p-8 flex-grow flex flex-col items-center justify-center min-h-[300px] text-gray-800 dark:text-gray-200 transition-colors duration-300 z-10 relative">
        {children}
      </div>
    </div>
  );
}
