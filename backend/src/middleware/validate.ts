import { Request, Response, NextFunction } from 'express';
import { z, ZodError } from 'zod';

export const createPromptSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  prompt: z.string().min(1, 'Prompt content is required'),
  category: z.string().min(1, 'Category is required'),
  tags: z.array(z.string()).optional(),
  description: z.string().optional(),
  isFavorite: z.boolean().optional(),
  isPinned: z.boolean().optional(),
});

export const reorderSchema = z.object({
  orderedIds: z.array(z.string()).min(1, 'Array of ordered IDs is required'),
});

export const updatePromptSchema = createPromptSchema.partial();

export const validate =
  (schema: z.AnyZodObject) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      req.body = await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({
          error: 'Validation failed',
          details: error.errors.map((e) => `${e.path.join('.')}: ${e.message}`),
        });
        return;
      }
      next(error);
    }
  };