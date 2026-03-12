'use client';
import { useState, useMemo } from 'react';
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import BookmarkComponent from "../components/BookmarkComponent";
import ItemComponent from "../components/ItemComponent";
import { items as initialItems } from "../data/items";

export default function Home() {
  const [items, setItems] = useState(initialItems);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [searchItems,setSearchItem] = useState('');

  const resetFilters = () => {
      setSortOrder(null);
      setShowSavedOnly(false);
      setSearchItem('');
  };

  const processedItems = useMemo(() => {
    let result = items.slice(0);
    
    if (searchItems) {
      result = result.filter(item => 
        item.item_name.toLowerCase().includes(searchItems.toLowerCase())
      );
    }
    if (showSavedOnly) {
      result = result.filter((i) => i.saved);
    }

    if (sortOrder === 'asc') {
      result.sort((a, b) => a.item_name.localeCompare(b.item_name));
    } else if (sortOrder === 'desc') {
      result.sort((a, b) => b.item_name.localeCompare(a.item_name));
    }
    
    return result;
  }, [items, sortOrder, showSavedOnly, searchItems]); 

  const toggleBookmark = (id: number) => {
    setItems((prev) => 
      prev.map((item) => {
        if (item.id === id) {
          return {
            id: item.id,
            item_name: item.item_name,
            item_description: item.item_description,
            item_price: item.item_price,
            image: item.image,
            saved: !item.saved,
          };
        }
        return item;
      })
    );
  };

  return (
    <div className="bg-[#0a0b0d] min-h-screen">
 
      <Navbar onSearch={setSearchItem} /> 
      <div className="flex flex-row gap-3">
        
        <Sidebar />
        <div className=" flex flex-col gap-3 w-full">
          
          <BookmarkComponent
            onReset={resetFilters}
            onSortAsc={() => setSortOrder('asc')}
            onSortDesc={() => setSortOrder('desc')}
            onToggleSaved={() => setShowSavedOnly(!showSavedOnly)}
            isFilterActive={showSavedOnly}
          />
          {processedItems.map((item) => (
            <ItemComponent 
              key={item.id} 
              items={item} 
              onBookmark={() => toggleBookmark(item.id)} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}