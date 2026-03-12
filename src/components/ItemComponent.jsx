'use client';
import { Bookmark } from "lucide-react";
import DetailButtomComponent from "./DetailButtomComponent";

export default function ItemComponent({ items, onBookmark }) {

  const { item_name, item_description, item_price, image, saved } = items;

  return (
    <div className="w-full mr-2 flex gap-3 items-center justify-between rounded-2xl p-5 bg-gray-950 border-b border-gray-800/50 hover:bg-[#111218] transition-all">
      <div className="flex items-center  rounded-2xl gap-4">
        <img src={image} className="w-20 h-14 rounded-lg object-cover" alt={item_name} />
        <div>
          <div className="flex flex-row gap-2">
            <span className="text-white font-sans font-bold text-sm">{item_name}</span>
            <span className="text-gray-400  font-sans">${item_price}</span>
            <button onClick={onBookmark}>
              <Bookmark 
                size={20} 
                className={saved ? "text-yellow-400 fill-yellow-400" : "text-white"} 
              />
            </button>
          </div>
          <p className="text-gray-400 text-xs">{item_description}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">      
        <DetailButtomComponent item={items} />
      </div>
    </div>
  );
}