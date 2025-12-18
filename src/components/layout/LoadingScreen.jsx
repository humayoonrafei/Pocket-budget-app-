import React from 'react';

const LoadingScreen = () => (
  <div className="flex flex-col items-center justify-center h-screen bg-slate-50 text-slate-400">
    <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
    <p className="text-sm font-semibold tracking-wide uppercase">Pocket Budget</p>
  </div>
);

export default LoadingScreen;