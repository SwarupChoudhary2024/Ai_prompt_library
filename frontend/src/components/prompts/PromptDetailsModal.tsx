// src/components/prompts/PromptDetailsModal.tsx
import React from 'react';
import { Prompt } from '../../store/promptSlice';

interface PromptDetailsModalProps {
  prompt: Prompt | null;
  onClose: () => void;
  onEdit: (prompt: Prompt) => void;
}

export const PromptDetailsModal: React.FC<PromptDetailsModalProps> = ({ prompt, onClose, onEdit }) => {
  if (!prompt) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-xl space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
              {prompt.category}
            </span>
            <h2 className="text-xl font-bold mt-2 text-gray-900 dark:text-white">{prompt.title}</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-lg">✕</button>
        </div>

        {prompt.description && (
          <p className="text-sm text-gray-600 dark:text-gray-300">{prompt.description}</p>
        )}

        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 font-mono text-sm whitespace-pre-wrap">
          {prompt.prompt}
        </div>

        <div className="flex justify-between items-center pt-2">
          <div className="flex gap-1.5 flex-wrap">
            {prompt.tags?.map((tag) => (
              <span key={tag} className="px-2 py-0.5 text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-500 rounded-md">
                #{tag}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => { onClose(); onEdit(prompt); }}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition"
            >
              Edit Prompt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};