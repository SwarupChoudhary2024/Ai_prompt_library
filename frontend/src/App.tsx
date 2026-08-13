import React, { useState, useRef, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import {
  setSearchQuery,
  setSelectedCategory,
  setFavoritesOnly,
  setSortBy,
  fetchPrompts,
} from './store/promptSlice';
import { useTheme } from './hooks/useTheme';
import { DashboardCards } from './components/dashboard/DashboardCards';
import { PromptList } from './components/prompts/PromptList';
import { PromptModal } from './components/prompts/PromptModal';

const CATEGORIES = ['All', 'General', 'Coding', 'Writing', 'Marketing', 'Productivity', 'Design','Data Science','Business','Education','Customer Support',];

export const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const { theme, toggleTheme } = useTheme();
  const { searchQuery, selectedCategory, favoritesOnly, sortBy } = useAppSelector(
    (state) => state.prompts
  );

  const searchInputRef = useRef<HTMLInputElement>(null);
  const [isPromptModalOpen, setIsPromptModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchPrompts());
  }, [dispatch]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setIsPromptModalOpen(true);
      }
      if (e.key === 'Escape') {
        setIsPromptModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200">
      
      {/* 1. FIXED TOP NAVBAR (z-30) */}
      <header className="sticky top-0 z-30 w-full backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Left: Brand Identity */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-500/20">
              ⚡
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 dark:from-white dark:via-gray-200 dark:to-gray-400 bg-clip-text text-transparent">
                PromptHub
              </h1>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 font-medium -mt-1">
                AI Library & Organizer
              </p>
            </div>
          </div>

          {/* Center: Search Input */}
          <div className="flex-1 max-w-lg relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 text-sm">
              🔍
            </div>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              placeholder="Search prompts... (Ctrl + K)"
              className="w-full pl-9 pr-14 py-2 text-sm bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition"
            />
            <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none">
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-semibold text-gray-400 bg-gray-200 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600">
                ⌘K
              </kbd>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 transition"
              title="Toggle Theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <button
              onClick={() => setIsPromptModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-500/20 active:scale-95 transition"
            >
              <span>+ New Prompt</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. MAIN CONTENT AREA (Flex Grow) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Metric Cards Banner */}
        <section className="w-full">
          <DashboardCards />
        </section>

        {/* Layout Split: Sticky Controls & Grid */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          
          {/* Left Sidebar / Filter Drawer (Desktop: Sticky, Mobile: Top) */}
          <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-20 space-y-4 bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
            
            {/* Category Header */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Categories
              </h3>
              <div className="flex flex-wrap lg:flex-col gap-1.5">
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => dispatch(setSelectedCategory(category))}
                      className={`w-auto lg:w-full text-left px-3 py-1.5 text-xs font-medium rounded-xl transition ${
                        isActive
                          ? 'bg-blue-600 text-white font-semibold shadow-sm'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <hr className="border-gray-100 dark:border-gray-800" />

            {/* Filters & Sorting */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Preferences
              </h3>

              <button
                onClick={() => dispatch(setFavoritesOnly(!favoritesOnly))}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium rounded-xl border transition ${
                  favoritesOnly
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-600 dark:text-amber-400'
                    : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                }`}
              >
                <span>Favorites Only</span>
                <span>{favoritesOnly ? '❤️' : '🤍'}</span>
              </button>

              <div className="space-y-1">
                <label className="text-xs text-gray-500 dark:text-gray-400">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => dispatch(setSortBy(e.target.value as any))}
                  className="w-full px-3 py-1.5 text-xs font-medium bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="a-z">Title (A-Z)</option>
                  <option value="z-a">Title (Z-A)</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Right Main Grid */}
          <section className="flex-1 w-full min-w-0">
            <PromptList />
          </section>
        </div>
      </main>

      {/* 3. MODAL OVERLAY (z-50) */}
      <PromptModal
        isOpen={isPromptModalOpen}
        onClose={() => setIsPromptModalOpen(false)}
      />
    </div>
  );
};

export default App;