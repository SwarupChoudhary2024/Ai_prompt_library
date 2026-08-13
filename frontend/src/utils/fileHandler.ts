import { Prompt } from '../services/api';

export const exportPromptsToJson = (prompts: Prompt[]) => {
  const dataStr = JSON.stringify(prompts, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `ai-prompts-backup-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const parseImportedJson = (fileContent: string): Partial<Prompt>[] => {
  try {
    const parsed = JSON.parse(fileContent);
    if (!Array.isArray(parsed)) {
      throw new Error('Invalid format: Root element must be an array of prompts.');
    }

    // Basic validation for required fields
    const validPrompts = parsed.filter(
      (item) => typeof item.title === 'string' && typeof item.prompt === 'string' && typeof item.category === 'string'
    );

    return validPrompts;
  } catch (error) {
    throw new Error('Failed to parse JSON file. Ensure it is valid JSON.');
  }
};