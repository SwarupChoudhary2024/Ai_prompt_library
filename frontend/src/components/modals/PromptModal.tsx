import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../store';
import { createPrompt, fetchPrompts } from '../../store/promptSlice';
import { promptService, Prompt } from '../../services/api';

const CATEGORIES = [
  'Coding',
  'Marketing',
  'Content Writing',
  'Email',
  'Resume',
  'SQL',
  'Design',
  'Social Media',
  'Productivity',
  'Others',
];

interface PromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingPrompt?: Prompt | null;
}

export default function PromptModal({ isOpen, onClose, editingPrompt }: PromptModalProps) {
  const dispatch = useDispatch<AppDispatch>();

  const [title, setTitle] = useState('');
  const [promptContent, setPromptContent] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  useEffect(() => {
    if (editingPrompt) {
      setTitle(editingPrompt.title);
      setPromptContent(editingPrompt.prompt);
      setCategory(editingPrompt.category);
      setDescription(editingPrompt.description || '');
      setTagsInput(editingPrompt.tags ? editingPrompt.tags.join(', ') : '');
    } else {
      setTitle('');
      setPromptContent('');
      setCategory(CATEGORIES[0]);
      setDescription('');
      setTagsInput('');
    }
  }, [editingPrompt, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const tags = tagsInput.split(',').map((t) => t.trim()).filter(Boolean);

    try {
      if (editingPrompt) {
        await promptService.updatePrompt(editingPrompt.id, {
          title,
          prompt: promptContent,
          category,
          description,
          tags,
        });
      } else {
        await dispatch(
          createPrompt({
            title,
            prompt: promptContent,
            category,
            description,
            tags,
            isFavorite: false,
            isPinned: false,
          })
        ).unwrap();
      }
      dispatch(fetchPrompts());
      onClose();
    } catch (error) {
      console.error('Failed to save prompt:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 border border-gray-700 rounded-lg max-w-lg w-full p-6 text-white">
        <h2 className="text-xl font-bold mb-4">
          {editingPrompt ? 'Edit Prompt' : 'Create New Prompt'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              placeholder="e.g., Express API Error Handler"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Prompt Content</label>
            <textarea
              required
              rows={4}
              value={promptContent}
              onChange={(e) => setPromptContent(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-blue-500"
              placeholder="Write your AI prompt here..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Description (Optional)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              placeholder="Brief description of what this prompt does"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Tags (comma-separated)</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              placeholder="react, typescript, api"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-sm font-medium"
            >
              {editingPrompt ? 'Update Prompt' : 'Save Prompt'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}