// import axios from 'axios';

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// // Base Axios Instance
// export const client = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// export interface Prompt {
//   id: string;
//   title: string;
//   prompt: string;
//   category: string;
//   tags: string[];
//   description?: string;
//   isFavorite: boolean;
//   isPinned: boolean;
//   order: number;
//   createdAt: string;
//   updatedAt: string;
// }

// export type NewPromptData = Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'order' | 'isFavorite' | 'isPinned'> & {
//   isFavorite?: boolean;
//   isPinned?: boolean;
// };

// // Main API Export used by Redux promptSlice
// export const api = {
//   getPrompts: (params?: { category?: string; search?: string }) =>
//     client.get<Prompt[]>('/prompts', { params }),

//   createPrompt: (data: NewPromptData) =>
//     client.post<Prompt>('/prompts', data),

//   updatePrompt: (id: string, data: Partial<Prompt>) =>
//     client.put<Prompt>(`/prompts/${id}`, data),

//   deletePrompt: (id: string) =>
//     client.delete<{ message: string }>(`/prompts/${id}`),
// };

// // Service Alias
// export const promptService = api;
// export default api;


import axios from 'axios';
import { Prompt, NewPromptData } from '@/store/promptSlice';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  getPrompts: () => client.get<Prompt[]>('/prompts'),
  createPrompt: (data: NewPromptData) => client.post<Prompt>('/prompts', data),
  updatePrompt: (id: string, data: Partial<Prompt>) => client.patch<Prompt>(`/prompts/${id}`, data),
  deletePrompt: (id: string) => client.delete(`/prompts/${id}`),
  reorderPrompts: (orderedIds: string[]) => client.post('/prompts/reorder', { orderedIds }),
};