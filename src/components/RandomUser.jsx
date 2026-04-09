import React, { useState, useEffect } from 'react';
import Card from './Card';
import { User, Mail, Phone, RefreshCw, CalendarDays, MapPin } from 'lucide-react';

export default function RandomUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUser = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('https://randomuser.me/api/');
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      setUser(data.results[0]);
    } catch (err) {
      setError('Could not fetch user profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <Card title="Random User Profile" icon={User}>
      {loading ? (
        <div className="flex flex-col items-center justify-center text-blue-500 animate-pulse w-full h-48">
          <RefreshCw className="w-8 h-8 animate-spin mb-3" />
          <p className="font-medium text-slate-500 dark:text-slate-400">Loading profile...</p>
        </div>
      ) : error ? (
        <div className="flex items-center justify-center text-red-500 font-medium h-48">{error}</div>
      ) : user ? (
        <div className="flex flex-col items-center w-full max-w-sm">
          <div className="relative mb-5 group">
            <div className="w-24 h-24 rounded-full overflow-hidden border-[3px] border-white dark:border-slate-800 shadow-xl relative z-10 bg-slate-200 transition-transform duration-300 group-hover:scale-110">
              <img src={user.picture.large} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 rounded-full border-4 border-blue-400/40 scale-[1.15] animate-ping opacity-30 z-0 group-hover:opacity-60 transition-opacity"></div>
          </div>
          
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1 tracking-tight">
            {user.name.first} {user.name.last}
          </h3>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-1.5 capitalize">
            <MapPin className="w-3.5 h-3.5" />
            {user.location.city}, {user.location.country}
          </p>

          <div className="w-full space-y-3 mb-6 bg-slate-50/80 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700/50 text-sm shadow-inner">
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 py-1.5 px-3 rounded-lg shadow-sm">
              <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
              <span className="truncate font-medium">{user.email}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 py-1.5 px-3 rounded-lg shadow-sm">
              <Phone className="w-4 h-4 text-green-500 flex-shrink-0" />
              <span className="font-medium">{user.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 py-1.5 px-3 rounded-lg shadow-sm">
              <CalendarDays className="w-4 h-4 text-purple-500 flex-shrink-0" />
              <span className="font-medium">Age: {user.dob.age} yrs</span>
            </div>
          </div>

          <button 
            onClick={fetchUser}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg active:scale-95 text-sm"
          >
            Get New User
          </button>
        </div>
      ) : null}
    </Card>
  );
}
