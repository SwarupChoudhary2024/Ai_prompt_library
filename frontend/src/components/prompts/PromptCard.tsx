import React from 'react';
import { Prompt, toggleFavoritePrompt, togglePinPrompt, deletePrompt, duplicatePrompt } from '../../store/promptSlice';
import { useAppDispatch } from '../../store/hooks';

export interface PromptCardProps {
  prompt: Prompt;
  onEdit?: () => void;
  onClick?: () => void;
}

export const PromptCard: React.FC<PromptCardProps> = ({ prompt, onEdit, onClick }) => {
  const dispatch = useAppDispatch();

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.prompt);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleFavoritePrompt(prompt));
  };

  const handleTogglePin = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(togglePinPrompt(prompt));
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this prompt?')) {
      dispatch(deletePrompt(prompt.id));
    }
  };

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(duplicatePrompt(prompt));
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEdit) onEdit();
  };

  return (
    <div
      onClick={onClick}
      className={`group relative p-5 bg-white dark:bg-gray-800 rounded-2xl border transition-all duration-200 hover:shadow-md flex flex-col justify-between cursor-pointer ${
        prompt.isPinned
          ? 'border-blue-500/50 dark:border-blue-500/40 bg-blue-50/20 dark:bg-blue-950/10'
          : 'border-gray-200 dark:border-gray-700/80 hover:border-gray-300 dark:hover:border-gray-600'
      }`}
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/60">
            {prompt.category}
          </span>

          <div className="flex items-center gap-1 opacity-90 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={handleTogglePin}
              title={prompt.isPinned ? 'Unpin prompt' : 'Pin to top'}
              className={`p-1.5 rounded-lg text-xs transition ${
                prompt.isPinned
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/50'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              📌
            </button>

            <button
              type="button"
              onClick={handleToggleFavorite}
              title={prompt.isFavorite ? 'Remove favorite' : 'Add favorite'}
              className={`p-1.5 rounded-lg text-xs transition ${
                prompt.isFavorite
                  ? 'text-red-500 bg-red-50 dark:bg-red-950/50'
                  : 'text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {prompt.isFavorite ? '❤️' : '🤍'}
            </button>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-gray-900 dark:text-white text-base mb-1 line-clamp-1">
          {prompt.title}
        </h3>

        {/* Description / Text */}
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-3">
          {prompt.description || prompt.prompt}
        </p>
      </div>

      <div>
        {/* Tags */}
        {prompt.tags && prompt.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {prompt.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[11px] font-medium bg-gray-100 dark:bg-gray-700/60 text-gray-500 dark:text-gray-400 rounded-md"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700/60">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleCopy}
              className="px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
            >
              📋 Copy
            </button>

            {onEdit && (
              <button
                type="button"
                onClick={handleEditClick}
                className="px-2.5 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 rounded-lg transition"
              >
                ✏️ Edit
              </button>
            )}

            <button
              type="button"
              onClick={handleDuplicate}
              className="px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
            >
              📄 Duplicate
            </button>
          </div>

          <button
            type="button"
            onClick={handleDelete}
            className="p-1 text-xs text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg transition"
            title="Delete prompt"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptCard;