import React from 'react';

export default function Navbar({ onSearch }) {
  return (
    <div className="flex z-20 sticky top-0 flex-row h-20 px-8 bg-[#0f1117] items-center justify-between border-b border-[#1a1c23]">
      <div className="flex flex-row items-center gap-3">
        <img 
          src="https://static.vecteezy.com/system/resources/thumbnails/018/871/732/small/cute-and-happy-dog-png.png" 
          alt="Avatar" 
          className="w-15 h-15 rounded-full border-2 border-white"
        />
        <h1 className="font-bold text-lg text-white">Dashboard</h1>
      </div>
      <input 
        type="text" 
        placeholder="Search by item name..." 
        onChange={(e) => onSearch(e.target.value)}
        className="w-80 h-10 bg-[#1a1c23] text-gray-300 text-sm px-4 rounded-xl border border-gray-800 focus:outline-none focus:border-blue-500 transition-colors"
      />
    </div>
  );
}