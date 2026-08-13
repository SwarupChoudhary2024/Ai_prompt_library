import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { api } from '@/services/api';

export interface Prompt {
  id: string;
  title: string;
  prompt: string;
  category: string;
  tags: string[];
  description?: string;
  isFavorite: boolean;
  isPinned: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export type NewPromptData = Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'order' | 'isFavorite' | 'isPinned'> & {
  isFavorite?: boolean;
  isPinned?: boolean;
};

interface PromptState {
  items: Prompt[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  selectedCategory: string;
  favoritesOnly: boolean;
  sortBy: 'newest' | 'oldest' | 'a-z' | 'z-a';
}

const LOCAL_STORAGE_KEY = 'ai_prompts_backup';

const loadLocalPrompts = (): Prompt[] => {
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (data) return JSON.parse(data);
    
    const initialPrompts: Prompt[] = [
      {
        id: '1',
        title: 'Code Refactor Assistant',
        prompt: 'Refactor the following React component for optimal performance and readability.',
        category: 'Coding',
        tags: ['react', 'typescript'],
        description: 'Clean up components and improve maintainability.',
        isFavorite: true,
        isPinned: true,
        order: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialPrompts));
    return initialPrompts;
  } catch {
    return [];
  }
};

const saveLocalPrompts = (prompts: Prompt[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(prompts));
  } catch (err) {
    console.error('Failed saving to LocalStorage', err);
  }
};

const initialState: PromptState = {
  items: loadLocalPrompts(),
  loading: false,
  error: null,
  searchQuery: '',
  selectedCategory: 'All',
  favoritesOnly: false,
  sortBy: 'newest',
};

// --- Hybrid Thunks ---

export const fetchPrompts = createAsyncThunk<Prompt[]>(
  'prompts/fetchAll',
  async () => {
    try {
      const response = await api.getPrompts();
      return response.data;
    } catch (err) {
      console.warn('API fetch failed. Falling back to local storage prompts.');
      return loadLocalPrompts();
    }
  }
);

export const createPrompt = createAsyncThunk<Prompt, NewPromptData>(
  'prompts/create',
  async (promptData) => {
    try {
      const response = await api.createPrompt(promptData);
      return response.data;
    } catch (err) {
      console.warn('API create failed. Saving prompt locally.');
      const localPrompt: Prompt = {
        ...promptData,
        id: Date.now().toString(),
        isFavorite: promptData.isFavorite ?? false,
        isPinned: promptData.isPinned ?? false,
        tags: promptData.tags || [],
        order: Date.now(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return localPrompt;
    }
  }
);

export const updatePrompt = createAsyncThunk<Prompt, { id: string; data: Partial<Prompt> }>(
  'prompts/update',
  async ({ id, data }, { getState }) => {
    try {
      const response = await api.updatePrompt(id, data);
      return response.data;
    } catch (err) {
      console.warn('API update failed. Updating prompt locally.');
      const state = getState() as { prompts: PromptState };
      const existing = state.prompts.items.find((p) => p.id === id);
      if (!existing) throw new Error('Prompt not found');

      return {
        ...existing,
        ...data,
        updatedAt: new Date().toISOString(),
      };
    }
  }
);

export const deletePrompt = createAsyncThunk<string, string>(
  'prompts/delete',
  async (id) => {
    try {
      await api.deletePrompt(id);
      return id;
    } catch (err) {
      console.warn('API delete failed. Deleting prompt locally.');
      return id;
    }
  }
);

export const toggleFavoritePrompt = createAsyncThunk<Prompt, Prompt>(
  'prompts/toggleFavorite',
  async (prompt) => {
    const updated = { ...prompt, isFavorite: !prompt.isFavorite, updatedAt: new Date().toISOString() };
    try {
      const response = await api.updatePrompt(prompt.id, updated);
      return response.data;
    } catch (err) {
      console.warn('API toggle favorite failed. Updating locally.');
      return updated;
    }
  }
);

export const togglePinPrompt = createAsyncThunk<Prompt, Prompt>(
  'prompts/togglePin',
  async (prompt) => {
    const updated = { ...prompt, isPinned: !prompt.isPinned, updatedAt: new Date().toISOString() };
    try {
      const response = await api.updatePrompt(prompt.id, updated);
      return response.data;
    } catch (err) {
      console.warn('API toggle pin failed. Updating locally.');
      return updated;
    }
  }
);

export const duplicatePrompt = createAsyncThunk<Prompt, Prompt>(
  'prompts/duplicate',
  async (prompt) => {
    const duplicatedData: NewPromptData = {
      title: `${prompt.title} (Copy)`,
      prompt: prompt.prompt,
      category: prompt.category,
      tags: prompt.tags,
      description: prompt.description,
      isFavorite: false,
      isPinned: false,
    };

    try {
      const response = await api.createPrompt(duplicatedData);
      return response.data;
    } catch (err) {
      console.warn('API duplicate failed. Duplicating locally.');
      return {
        ...duplicatedData,
        id: Date.now().toString(),
        isFavorite: false,
        isPinned: false,
        order: Date.now(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
  }
);

export const persistReorder = createAsyncThunk<void, string[]>(
  'prompts/persistReorder',
  async (orderedIds) => {
    try {
      await api.reorderPrompts(orderedIds);
    } catch (err) {
      console.warn('Backend reorder sync failed. Local state retained.');
    }
  }
);

const promptSlice = createSlice({
  name: 'prompts',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    setFavoritesOnly: (state, action: PayloadAction<boolean>) => {
      state.favoritesOnly = action.payload;
    },
    setSortBy: (state, action: PayloadAction<PromptState['sortBy']>) => {
      state.sortBy = action.payload;
    },
    reorderPrompts: (state, action: PayloadAction<{ sourceIndex: number; destinationIndex: number }>) => {
      const { sourceIndex, destinationIndex } = action.payload;
      const result = Array.from(state.items);
      const [removed] = result.splice(sourceIndex, 1);
      result.splice(destinationIndex, 0, removed);
      state.items = result;
      saveLocalPrompts(state.items);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPrompts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPrompts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        saveLocalPrompts(action.payload);
      })
      .addCase(fetchPrompts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch prompts';
      })
      .addCase(createPrompt.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
        saveLocalPrompts(state.items);
      })
      .addCase(updatePrompt.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
          saveLocalPrompts(state.items);
        }
      })
      .addCase(deletePrompt.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((p) => p.id !== action.payload);
        saveLocalPrompts(state.items);
      })
      .addCase(toggleFavoritePrompt.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
          saveLocalPrompts(state.items);
        }
      })
      .addCase(togglePinPrompt.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
          saveLocalPrompts(state.items);
        }
      })
      .addCase(duplicatePrompt.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
        saveLocalPrompts(state.items);
      });
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setFavoritesOnly,
  setSortBy,
  reorderPrompts,
} = promptSlice.actions;

export default promptSlice.reducer;