"use client";
import React, { useState } from 'react';
import ButtomComponent from './ButtonComponent';

export default function DetailButtomComponent({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <ButtomComponent onClick={() => setOpen(true)}>
        View
      </ButtomComponent>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60  p-4">
          
          <div className="relative w-full max-w-100 bg-[#1a1c23] border border-gray-700 text-white rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
            <button className="absolute top-3 right-3 w-15 h-8 border bg-gray-900 rounded-3xl text-gray-400 hover:text-white transition-colors" onClick={() => setOpen(false)}>
              Close
            </button>
            <div className="space-y-4">             
              <div className="space-y-2 text-sm font-sans">
                    <div>Items Detail</div>
                    <div>ID : <span className='text-gray-400'>{item.id}</span></div>
                    <div>Name: <span className='text-gray-400'>{item.item_name}</span></div>                    
                    <div>Price: <span className='text-gray-400'>${item.item_price}</span></div>
                    <div>Description: </div>
                    <span className='text-gray-400'>{item.item_description}</span>
                </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}