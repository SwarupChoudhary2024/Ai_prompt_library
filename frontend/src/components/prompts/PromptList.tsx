import React, { useMemo } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { reorderPrompts, persistReorder, Prompt } from '@/store/promptSlice';
import { PromptCard } from './PromptCard';
import { useDebounce } from '@/hooks/useDebounce';

interface PromptListProps {
  onEdit?: (prompt: Prompt) => void;
  onViewDetails?: (prompt: Prompt) => void;
}

export const PromptList: React.FC<PromptListProps> = ({ onEdit, onViewDetails }) => {
  const dispatch = useAppDispatch();
  const { items, loading, error, searchQuery, selectedCategory, favoritesOnly, sortBy } = useAppSelector(
    (state) => state.prompts
  );

  const debouncedSearch = useDebounce(searchQuery, 250);

  const isFilteringOrSorting =
    debouncedSearch.trim() !== '' ||
    selectedCategory !== 'All' ||
    favoritesOnly ||
    sortBy !== 'newest';

  const filteredPrompts = useMemo(() => {
    return items
      .filter((p) => {
        const query = debouncedSearch.toLowerCase();
        const matchesSearch =
          p.title.toLowerCase().includes(query) ||
          p.prompt.toLowerCase().includes(query) ||
          p.tags?.some((tag) => tag.toLowerCase().includes(query));

        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesFav = !favoritesOnly || p.isFavorite;

        return matchesSearch && matchesCategory && matchesFav;
      })
      .sort((a, b) => {
        if (a.isPinned !== b.isPinned) {
          return a.isPinned ? -1 : 1;
        }

        if (sortBy === 'newest') {
          return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
        }
        if (sortBy === 'oldest') {
          return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
        }
        if (sortBy === 'a-z') {
          return a.title.localeCompare(b.title);
        }
        if (sortBy === 'z-a') {
          return b.title.localeCompare(a.title);
        }
        return 0;
      });
  }, [items, debouncedSearch, selectedCategory, favoritesOnly, sortBy]);

  const handleOnDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    if (result.destination.index === result.source.index) return;

    const sourcePrompt = filteredPrompts[result.source.index];
    const destinationPrompt = filteredPrompts[result.destination.index];

    if (!sourcePrompt || !destinationPrompt) return;

    const sourceIndex = items.findIndex((p) => p.id === sourcePrompt.id);
    const destinationIndex = items.findIndex((p) => p.id === destinationPrompt.id);

    if (sourceIndex !== -1 && destinationIndex !== -1) {
      dispatch(reorderPrompts({ sourceIndex, destinationIndex }));
      
      const updatedIds = items.map((p) => p.id);
      dispatch(persistReorder(updatedIds));
    }
  };

  if (loading && items.length === 0) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error && items.length === 0) {
    return (
      <div className="p-4 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300 text-center my-6">
        <p className="font-medium">Failed to load prompts</p>
        <p className="text-sm mt-1">{error}</p>
      </div>
    );
  }

  if (filteredPrompts.length === 0) {
    return (
      <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-dashed border-gray-300 dark:border-gray-700 p-6">
        <p className="text-lg font-medium text-gray-600 dark:text-gray-300">No prompts found</p>
        <p className="text-sm text-gray-400 mt-1">
          Try adjusting your search query, filter criteria, or create a new prompt.
        </p>
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={handleOnDragEnd}>
      <Droppable droppableId="prompts-list">
        {(provided) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredPrompts.map((prompt, index) => (
              <Draggable
                key={prompt.id}
                draggableId={prompt.id}
                index={index}
                isDragDisabled={isFilteringOrSorting}
              >
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`transition-shadow ${
                      snapshot.isDragging ? 'shadow-2xl z-50 opacity-90' : ''
                    }`}
                  >
                    <PromptCard
                      prompt={prompt}
                      onEdit={onEdit ? () => onEdit(prompt) : undefined}
                      onClick={onViewDetails ? () => onViewDetails(prompt) : undefined}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default PromptList;