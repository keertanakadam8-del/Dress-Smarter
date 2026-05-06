import React, { useState } from 'react';
import { Plus, Search, Filter, Trash2, Heart } from 'lucide-react';
import { useWardrobe } from '../hooks/useWardrobe';
import AddClothesModal from './AddClothesModal';
import { WardrobeItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Wardrobe({ user }: { user: any }) {
  const { items, loading, addItem, removeItem, toggleFavorite } = useWardrobe(user.uid);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredItems = items.filter(item => {
    const matchesFilter = filter === 'all' || item.type === filter || (filter === 'favorites' && item.isFavorite);
    const matchesSearch = item.category.toLowerCase().includes(search.toLowerCase()) || 
                          item.color.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  if (loading) {
    return <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold tracking-tight">Wardrobe</h1>
          <p className="text-gray-500">Your collection of {items.length} items.</p>
        </div>
        
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-black text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap self-start"
        >
          <Plus className="w-5 h-5" />
          Add New Item
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search color, brand or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-2xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
          {['all', 'favorites', 'top', 'bottom', 'shoes', 'outerwear', 'accessory'].map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={cn(
                "px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap",
                filter === t ? 'bg-black text-white' : 'bg-white text-gray-500 border border-gray-100 hover:border-gray-300'
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="py-20 text-center space-y-4 bg-white rounded-3xl border border-dashed border-gray-200">
          <p className="text-gray-400 font-medium">No items found matching your search.</p>
          <button onClick={() => {setFilter('all'); setSearch('')}} className="text-black font-bold underline">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <WardrobeItemCard 
                key={item.id} 
                item={item} 
                onDelete={() => removeItem(item.id)} 
                onToggleFavorite={() => toggleFavorite(item.id, !!item.isFavorite)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {showAddModal && <AddClothesModal onClose={() => setShowAddModal(false)} onAdd={addItem} />}
    </div>
  );
}

interface WardrobeItemCardProps {
  key?: React.Key;
  item: WardrobeItem;
  onDelete: () => void | Promise<void>;
  onToggleFavorite: () => void | Promise<void>;
}

function WardrobeItemCard({ item, onDelete, onToggleFavorite }: WardrobeItemCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all"
    >
      <div className="aspect-[3/4] relative overflow-hidden bg-gray-50">
        <img
          src={item.imageUrl || ''}
          alt={item.category}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1">
          <span className="bg-white/90 backdrop-blur-sm text-[10px] font-black uppercase px-2 py-1 rounded-lg">
            {item.type}
          </span>
        </div>
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onToggleFavorite}
            className={cn(
              "p-2 backdrop-blur-sm rounded-full transition-all",
              item.isFavorite ? "bg-red-500 text-white" : "bg-white/90 text-gray-400 hover:text-red-500"
            )}
          >
            <Heart className={cn("w-4 h-4", item.isFavorite && "fill-current")} />
          </button>
          <button
            onClick={onDelete}
            className="p-2 bg-white/90 backdrop-blur-sm text-gray-400 rounded-full hover:text-black"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="p-4 space-y-1">
        <h3 className="font-bold text-sm truncate">{item.category || 'Untitled Item'}</h3>
        <div className="flex items-center justify-between text-[11px] text-gray-500 font-medium uppercase tracking-wider">
          <span>{item.color}</span>
          <span className="text-gray-300">•</span>
          <span>{item.occasion}</span>
        </div>
      </div>
    </motion.div>
  );
}
