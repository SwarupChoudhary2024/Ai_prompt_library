import React, { useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSelectedCategory, setFavoritesOnly, fetchPrompts, Prompt } from '@/store/promptSlice';

export const CATEGORIES = [
  'All',
  'General',
  'Coding',
  'Writing',
  'Marketing',
  'Productivity',
  'Design',
  'Data Science',
  'Business',
  'Education',
  'Customer Support',
] as const;

interface SidebarProps {
  onOpenCreateModal?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenCreateModal }) => {
  const dispatch = useAppDispatch();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { items, selectedCategory, favoritesOnly } = useAppSelector(
    (state) => state.prompts
  );

  const totalCount = items?.length || 0;
  const favoriteCount = items?.filter((p: Prompt) => p.isFavorite).length || 0;

  const handleCategorySelect = (category: string) => {
    dispatch(setSelectedCategory(category));
  };

  const handleToggleFavorites = () => {
    dispatch(setFavoritesOnly(!favoritesOnly));
  };

  const handleExportJSON = () => {
    if (!items || items.length === 0) {
      alert('No prompts available to export.');
      return;
    }

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(items, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `prompts_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target?.result as string);
        if (Array.isArray(importedData)) {
          const existing = JSON.parse(localStorage.getItem('ai_prompts_backup') || '[]');
          const merged = [...importedData, ...existing];

          const uniqueItems = Array.from(new Map(merged.map((item: Prompt) => [item.id, item])).values());
          localStorage.setItem('ai_prompts_backup', JSON.stringify(uniqueItems));

          dispatch(fetchPrompts());
          alert(`Successfully imported ${importedData.length} prompt(s)!`);
        } else {
          alert('Invalid JSON structure. Expected an array of prompts.');
        }
      } catch (err) {
        alert('Failed to parse JSON file. Please check the file format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <aside className="w-64 flex-shrink-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-5 flex flex-col justify-between min-h-screen">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-500/20">
            P
          </div>
          <div>
            <h1 className="font-bold text-gray-900 dark:text-white text-base leading-none">PromptHub</h1>
            <span className="text-[11px] text-gray-400 font-medium">AI Manager</span>
          </div>
        </div>

        {onOpenCreateModal && (
          <button
            type="button"
            onClick={onOpenCreateModal}
            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-xl shadow-sm transition flex items-center justify-center gap-2"
          >
            <span className="text-lg leading-none">+</span> New Prompt
          </button>
        )}

        <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
            Overview
          </span>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="p-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700">
              <span className="text-lg font-bold text-gray-900 dark:text-white block">{totalCount}</span>
              <span className="text-[10px] text-gray-500 dark:text-gray-400">Total Prompts</span>
            </div>
            <div className="p-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700">
              <span className="text-lg font-bold text-red-500 block">{favoriteCount}</span>
              <span className="text-[10px] text-gray-500 dark:text-gray-400">Favorites</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleFavorites}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition ${
            favoritesOnly
              ? 'bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <span className="flex items-center gap-2">
            <span>❤️</span> Favorites Only
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white dark:bg-gray-800 border text-gray-500">
            {favoriteCount}
          </span>
        </button>

        <div>
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2 px-1">
            Categories ({CATEGORIES.length - 1})
          </span>
          <nav className="space-y-1 max-h-[280px] overflow-y-auto pr-1">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const categoryCount =
                category === 'All'
                  ? totalCount
                  : items?.filter((p: Prompt) => p.category === category).length || 0;

              return (
                <button
                  type="button"
                  key={category}
                  onClick={() => handleCategorySelect(category)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-semibold border border-blue-100 dark:border-blue-900/50'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <span className="truncate">{category}</span>
                  <span className="text-xs opacity-60 ml-2">{categoryCount}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-2">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block px-1">
          Backup & Data
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleExportJSON}
            className="w-full py-2 px-3 text-xs font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition flex items-center justify-center gap-1"
          >
            <span>📥</span> Export
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-2 px-3 text-xs font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition flex items-center justify-center gap-1"
          >
            <span>📤</span> Import
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportJSON}
            className="hidden"
          />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;