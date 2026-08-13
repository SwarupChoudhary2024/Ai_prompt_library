import React from 'react';

interface MetricsProps {
  totalPrompts: number;
  favoritePrompts: number;
  categoriesCount: number;
}

export default function Metrics({
  totalPrompts,
  favoritePrompts,
  categoriesCount,
}: MetricsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 shadow">
        <p className="text-gray-400 text-sm">Total Prompts</p>
        <p className="text-2xl font-bold text-white">{totalPrompts}</p>
      </div>
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 shadow">
        <p className="text-gray-400 text-sm">Favorite Prompts</p>
        <p className="text-2xl font-bold text-white">{favoritePrompts}</p>
      </div>
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 shadow">
        <p className="text-gray-400 text-sm">Categories Used</p>
        <p className="text-2xl font-bold text-white">{categoriesCount} / 10</p>
      </div>
    </div>
  );
}