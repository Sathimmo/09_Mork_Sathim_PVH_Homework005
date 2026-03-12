import { ArrowUpAZ, ArrowUpZA, BookMarked } from 'lucide-react';

export default function BookmarkComponent({ onSortAsc, onSortDesc, onToggleSaved, onReset, isFilterActive }) {
  return (
    <div className="flex sticky top-20 items-center justify-between w-full py-4 px-6 bg-[#0a0b0d] text-white">
      <button 
        onClick={onReset}
        className="bg-white text-black text-sm px-5 py-1.5 rounded-lg hover:text-yellow-400 font-bold Back">
          Back
        </button>
      <div className="flex items-center gap-4 cursor-pointer">
        <span 
          onClick={onToggleSaved} 
          className="text-sm font-bold flex items-center gap-2 hover:text-yellow-400"
        >
          Your Bookmark <BookMarked size={30} />
        </span>
        <ArrowUpAZ size={30} className="hover:text-yellow-400" onClick={onSortAsc} />
        <ArrowUpZA size={30} className="hover:text-yellow-400" onClick={onSortDesc} />
      </div>
    </div>
  );
}