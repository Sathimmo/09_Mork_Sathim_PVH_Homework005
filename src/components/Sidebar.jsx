import React from 'react';

export default function Sidebar() {
  const menuItems = ["Overview", "Items", "Orders", "Customers", "Settings"];

  return (
    <aside className="mt-1 flex flex-col w-64 sticky top-0 h-full p-6 bg-[#0f1117] rounded-2xl border-[#1a1c23]">
      <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-6 ml-2">
        Menu
      </p>
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <div 
            key={item} 
            className="cursor-pointer text-gray-300 hover:text-white bg-[#222326] hover:bg-[#1a1c23] transition-all duration-200 px-4 py-3 rounded-xl flex items-center"
          >
            {item}
          </div>
        ))}
      </nav>
    </aside>
  );
}