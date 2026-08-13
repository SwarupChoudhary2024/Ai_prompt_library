import React from 'react';

interface HeaderProps {
  onAddClick: () => void;
  onExportClick: () => void;
  onImportClick: () => void;
}

export default function Header({
  onAddClick,
  onExportClick,
  onImportClick,
}: HeaderProps) {
  return (
    <header className="mb-8 border-b border-gray-800 pb-4 flex flex-wrap justify-between items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold text-white">AI Prompt Library</h1>
        <p className="text-gray-400 text-sm mt-1">Manage and organize your reusable prompts</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onExportClick}
          className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition"
        >
          Export JSON
        </button>
        <button
          onClick={onImportClick}
          className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition"
        >
          Import JSON
        </button>
        <button
          onClick={onAddClick}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-lg"
        >
          + Add New Prompt
        </button>
      </div>
    </header>
  );
}