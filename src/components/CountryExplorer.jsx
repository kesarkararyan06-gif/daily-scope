import React, { useState } from 'react';
import Card from './Card';
import { Globe, Search, RefreshCw, Users, MapPin, Building2 } from 'lucide-react';

export default function CountryExplorer() {
  const [searchTerm, setSearchTerm] = useState('');
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchCountry = async (e) => {
    e?.preventDefault();
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    setError('');
    setCountry(null);
    try {
      const res = await fetch(`https://restcountries.com/v3.1/name/${searchTerm}`);
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      
      if (data && data.length > 0) {
        setCountry(data[0]); // Pick exact/closest match
      } else {
        setError('No country found.');
      }
    } catch (err) {
      console.error("Countries API Error:", err);
      setError('Could not fetch countries data. Try another name!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="Country Explorer" icon={Globe}>
      <div className="w-full flex-1 flex flex-col h-full items-center">
        {/* Search */}
        <form onSubmit={fetchCountry} className="flex gap-3 mb-8 w-full max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by country name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors text-black dark:text-white placeholder:text-gray-400 shadow-sm"
            />
          </div>
          <button 
            type="submit"
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-3 rounded-lg font-medium transition-colors shadow-sm focus:ring-2 focus:ring-cyan-500"
          >
            Search
          </button>
        </form>

        {loading ? (
          <div className="flex flex-col items-center justify-center text-cyan-500 animate-pulse w-full min-h-[250px]">
            <RefreshCw className="w-8 h-8 animate-spin mb-3" />
            <p className="font-medium text-gray-500 dark:text-gray-400">Loading...</p>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center text-red-500 font-medium min-h-[250px] text-center px-4">
            {error}
          </div>
        ) : !country ? (
          <div className="flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 min-h-[250px] italic">
            Search for a country to see detailed demographics.
          </div>
        ) : (
           <div className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm animate-in zoom-in-95 duration-300">
             
             <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8 text-center sm:text-left">
               {country?.flags?.svg && (
                 <img src={country.flags.svg} alt={country?.name?.common || "Flag"} className="w-32 md:w-40 rounded-lg shadow-md border border-gray-100 dark:border-gray-700 object-cover" />
               )}
               <div className="flex flex-col justify-center h-full pt-2">
                 <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight mb-2">
                   {country?.name?.common || "Unknown"}
                 </h3>
                 <p className="text-md text-gray-500 dark:text-gray-400 font-medium">
                   {country?.name?.official !== country?.name?.common && country?.name?.official}
                 </p>
               </div>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm md:text-base">
               <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800 transition-colors">
                 <p className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1.5"><MapPin className="w-5 h-5 text-emerald-500" /> Region</p>
                 <p className="font-semibold text-gray-800 dark:text-gray-200">{country?.region || "N/A"} {country?.subregion ? `(${country.subregion})` : ''}</p>
               </div>
               
               <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800 transition-colors">
                 <p className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1.5"><Building2 className="w-5 h-5 text-blue-500" /> Capital</p>
                 <p className="font-semibold text-gray-800 dark:text-gray-200">{country?.capital?.[0] || 'None'}</p>
               </div>
               
               <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800 transition-colors">
                 <p className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1.5"><Users className="w-5 h-5 text-indigo-500" /> Population</p>
                 <p className="font-semibold text-gray-800 dark:text-gray-200">{country?.population?.toLocaleString() || '0'}</p>
               </div>
               
               <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800 transition-colors">
                 <p className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1.5"><Globe className="w-5 h-5 text-cyan-500" /> Languages</p>
                 <p className="font-semibold text-gray-800 dark:text-gray-200">
                   {country?.languages ? Object.values(country.languages).join(', ') : 'None'}
                 </p>
               </div>
             </div>
             
             {country?.maps?.googleMaps && (
               <div className="mt-8 text-center bg-gray-50 dark:bg-gray-900/50 py-3 rounded-lg border border-gray-100 dark:border-gray-800 transition-colors">
                 <a 
                   href={country.maps.googleMaps} 
                   target="_blank" 
                   rel="noreferrer"
                   className="text-cyan-600 hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300 font-bold text-sm tracking-wide"
                 >
                   VIEW ON GOOGLE MAPS →
                 </a>
               </div>
             )}
           </div>
        )}
      </div>
    </Card>
  );
}
