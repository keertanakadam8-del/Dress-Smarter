import React from 'react';
import { Calendar, Search } from 'lucide-react';

export default function Outfits({ user }: { user: any }) {
  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">Outfits</h1>
        <p className="text-gray-500">History of your daily selections.</p>
      </div>

      <div className="bg-white rounded-3xl p-20 text-center border border-dashed border-gray-200">
        <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Calendar className="text-gray-300 w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold mb-2">Coming Soon</h3>
        <p className="text-gray-500 max-w-sm mx-auto">
          The outfit history and scheduler are currently under development. 
          Use the Dashboard to get instant daily suggestions.
        </p>
      </div>
    </div>
  );
}
