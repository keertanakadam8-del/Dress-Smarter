import React, { useState } from 'react';
import { X, Upload, Plus } from 'lucide-react';
import { ItemType, Occasion, WeatherType } from '../types';

interface AddClothesModalProps {
  onClose: () => void;
  onAdd: (item: any) => void;
}

export default function AddClothesModal({ onClose, onAdd }: AddClothesModalProps) {
  const [type, setType] = useState<ItemType>('top');
  const [category, setCategory] = useState('');
  const [color, setColor] = useState('');
  const [occasion, setOccasion] = useState<Occasion>('casual');
  const [weather, setWeather] = useState<WeatherType>('all');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      type,
      category,
      color,
      occasion,
      weather,
      imageUrl: imageUrl || `https://picsum.photos/seed/${type}-${Math.random()}/300/400`,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold">Add to Wardrobe</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Item Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ItemType)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm"
              >
                <option value="top">Top</option>
                <option value="bottom">Bottom</option>
                <option value="shoes">Shoes</option>
                <option value="outerwear">Outerwear</option>
                <option value="accessory">Accessory</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Occasion</label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value as Occasion)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm"
              >
                <option value="casual">Casual</option>
                <option value="formal">Formal</option>
                <option value="party">Party</option>
                <option value="sport">Sport</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Weather</label>
              <select
                value={weather}
                onChange={(e) => setWeather(e.target.value as WeatherType)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm"
              >
                <option value="all">All Seasons</option>
                <option value="hot">Hot Weather</option>
                <option value="cold">Cold Weather</option>
                <option value="rainy">Rainy Days</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Color</label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="e.g. Navy Blue"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Description / Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Linen Button Down"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Image URL (Optional)</label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Paste image link here"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <Plus className="w-5 h-5" />
            Add Item
          </button>
        </form>
      </div>
    </div>
  );
}
