import React from 'react';
import { useAppSelector } from '../../store/hooks';

export const DashboardCards: React.FC = () => {
  const { items } = useAppSelector((state) => state.prompts);

  const totalPrompts = items.length;
  const favoritePrompts = items.filter((p) => p.isFavorite).length;
  const categoriesCount = new Set(items.map((p) => p.category)).size;

  // Sort by newest createdAt timestamp and pick the top 5
  const recentlyAdded = [...items]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6 mb-6">
      {/* Metric Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Prompts</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{totalPrompts}</p>
        </div>
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Favorite Prompts</p>
          <p className="text-3xl font-bold text-amber-500 mt-1">{favoritePrompts}</p>
        </div>
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Categories Used</p>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-1">{categoriesCount}</p>
        </div>
      </div>

      {/* Recently Added Section */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-3">Recently Added Prompts</h3>
        {recentlyAdded.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400 italic">No prompts available yet.</p>
        ) : (
          <ul className="divide-y divide-gray-100 dark:divide-gray-700">
            {recentlyAdded.map((item) => (
              <li key={item.id} className="py-2.5 flex justify-between items-center text-sm">
                <div className="flex flex-col">
                  <span className="font-medium text-gray-800 dark:text-gray-200 truncate max-w-xs sm:max-w-md">
                    {item.title}
                  </span>
                  <span className="text-xs text-gray-400">
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Just now'}
                  </span>
                </div>
                <span className="text-xs px-2.5 py-1 font-medium bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded-full border border-blue-200 dark:border-blue-800">
                  {item.category}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default DashboardCards;