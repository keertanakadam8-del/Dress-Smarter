import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Thermometer, MapPin, Sparkles, Plus, Calendar, Shirt } from 'lucide-react';
import { useWardrobe } from '../hooks/useWardrobe';
import { getCurrentWeather, WeatherData, getMockWeather } from '../lib/weather';
import { WardrobeItem, Occasion } from '../types';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function Dashboard({ user }: { user: any }) {
  const { items, loading: itemsLoading } = useWardrobe(user.uid);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [occasion, setOccasion] = useState<Occasion>('casual');
  const [suggestedOutfit, setSuggestedOutfit] = useState<WardrobeItem[]>([]);

  useEffect(() => {
    async function fetchWeather() {
      try {
        if (!navigator.geolocation) {
          setWeather(getMockWeather());
          setWeatherLoading(false);
          return;
        }

        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            try {
              const data = await getCurrentWeather(pos.coords.latitude, pos.coords.longitude);
              setWeather(data);
            } catch (err) {
              setWeather(getMockWeather());
            } finally {
              setWeatherLoading(false);
            }
          },
          () => {
            setWeather(getMockWeather());
            setWeatherLoading(false);
          }
        );
      } catch (err) {
        setWeather(getMockWeather());
        setWeatherLoading(false);
      }
    }
    fetchWeather();
  }, []);

  useEffect(() => {
    if (items.length > 0 && weather) {
      generateSuggestion();
    }
  }, [items, weather, occasion]);

  const generateSuggestion = () => {
    if (!weather) return;
    
    const eligible = items.filter(item => 
      (item.weather === 'all' || item.weather === weather.category || (weather.isRainy && item.weather === 'rainy')) &&
      (item.occasion === occasion)
    );

    const tops = eligible.filter(i => i.type === 'top');
    const bottoms = eligible.filter(i => i.type === 'bottom');
    const shoes = eligible.filter(i => i.type === 'shoes');

    const suggestion = [];
    if (tops.length) suggestion.push(tops[Math.floor(Math.random() * tops.length)]);
    if (bottoms.length) suggestion.push(bottoms[Math.floor(Math.random() * bottoms.length)]);
    if (shoes.length) suggestion.push(shoes[Math.floor(Math.random() * shoes.length)]);

    setSuggestedOutfit(suggestion);
  };

  const WeatherIcon = () => {
    if (!weather) return <Sun />;
    if (weather.isRainy) return <CloudRain className="text-blue-500" />;
    if (weather.category === 'hot') return <Sun className="text-orange-500" />;
    return <Cloud className="text-gray-400" />;
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Weather Card */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="lg:col-span-1 bg-white rounded-3xl p-8 border border-gray-100 flex flex-col justify-between h-[300px]"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-1">Current Weather</p>
              <div className="flex items-center gap-2">
                <MapPin className="w-3 h-3 text-gray-400" />
                <span className="text-xs text-gray-400 font-medium">Your Location</span>
              </div>
            </div>
            <div className="bg-gray-100 p-3 rounded-2xl">
              <WeatherIcon />
            </div>
          </div>
          
          <div>
            {weatherLoading ? (
              <div className="animate-pulse flex gap-4 items-end">
                <div className="h-16 w-32 bg-gray-100 rounded-lg"></div>
                <div className="h-6 w-20 bg-gray-100 rounded-lg mb-2"></div>
              </div>
            ) : (
              <div className="flex items-end gap-3">
                <span className="text-7xl font-light tracking-tighter leading-none">{Math.round(weather?.temp || 0)}°</span>
                <div className="mb-2">
                  <p className="text-xl font-bold capitalize">{weather?.description}</p>
                  <p className="text-gray-400 text-sm font-medium uppercase">{weather?.category} MODE</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Suggestion Control Card */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           className="lg:col-span-2 bg-black text-white rounded-3xl p-8 flex flex-col justify-between overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 p-8 opacity-20 rotate-12">
             <Sparkles className="w-32 h-32" />
          </div>
          
          <div className="z-10">
            <h2 className="text-3xl font-bold tracking-tight mb-2">Morning, {user.displayName?.split(' ')[0]}</h2>
            <p className="text-gray-500 font-medium">What's the plan for today?</p>
          </div>

          <div className="z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
            {['casual', 'formal', 'party', 'sport'].map((occ) => (
              <button
                key={occ}
                onClick={() => setOccasion(occ as Occasion)}
                className={cn(
                  "py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all",
                  occasion === occ ? "bg-white text-black" : "bg-white/10 text-white/60 hover:bg-white/20"
                )}
              >
                {occ}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold tracking-tight flex items-center gap-2">
             <Sparkles className="w-5 h-5" /> Recommended Outfit
          </h3>
          <button 
            onClick={generateSuggestion}
            className="text-sm font-bold underline underline-offset-4"
          >
            Shuffle
          </button>
        </div>

        {itemsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[1,2,3].map(i => <div key={i} className="aspect-[3/4] bg-gray-200 rounded-3xl animate-pulse" />)}
            </div>
        ) : items.length === 0 ? (
            <div className="bg-white rounded-3xl p-20 text-center border border-dashed border-gray-200">
               <p className="text-gray-400 mb-6 font-medium">Your wardrobe is empty. Add some clothes to see suggestions!</p>
            </div>
        ) : suggestedOutfit.length === 0 ? (
            <div className="bg-white rounded-3xl p-20 text-center border border-dashed border-gray-200">
                <p className="text-gray-400 font-medium">No items found for {occasion} & {weather?.category} weather.</p>
            </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {suggestedOutfit.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-white rounded-3xl border border-gray-100 overflow-hidden"
              >
                <div className="aspect-[4/5] bg-gray-50 overflow-hidden">
                  <img
                    src={item.imageUrl || ''}
                    alt={item.category}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                     <span className="text-[10px] font-black uppercase text-white/60 tracking-widest mb-1">{item.type}</span>
                     <h4 className="text-white font-bold text-lg">{item.category}</h4>
                     <p className="text-white/60 text-xs uppercase font-bold tracking-wider">{item.color}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Daily Stats (Optional) */}
      <div className="grid md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center justify-between">
            <div>
               <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">Total Items</p>
               <p className="text-2xl font-bold">{items.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center">
               <Shirt className="w-6 h-6" />
            </div>
         </div>
         <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center justify-between">
            <div>
               <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">Most Worn</p>
               <p className="text-2xl font-bold">Formal</p>
            </div>
            <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-2xl flex items-center justify-center">
               <Calendar className="w-6 h-6" />
            </div>
         </div>
         <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center justify-between">
            <div>
               <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">Style Index</p>
               <p className="text-2xl font-bold text-green-500">82%</p>
            </div>
            <div className="w-12 h-12 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center">
               <Plus className="w-6 h-6" />
            </div>
         </div>
      </div>
    </div>
  );
}
