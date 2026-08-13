import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';
import { validate, createPromptSchema, updatePromptSchema } from '../middleware/validate';

const router = Router();

// GET /api/prompts - Fetch all prompts (supports category & search query filters)
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categoryParam = req.query.category;
    const searchParam = req.query.search;

    const category = typeof categoryParam === 'string' ? categoryParam : undefined;
    const search = typeof searchParam === 'string' ? searchParam : undefined;

    const where: any = {};
    if (category && category !== 'All') where.category = category;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { prompt: { contains: search, mode: 'insensitive' } },
        { tags: { has: search } },
      ];
    }

    const prompts = await prisma.prompt.findMany({
      where,
      orderBy: [
        { isPinned: 'desc' },
        { isFavorite: 'desc' },
        { createdAt: 'desc' },
      ],
    });

    res.json(prompts);
  } catch (error) {
    next(error);
  }
});

// GET /api/prompts/:id - Fetch single prompt by ID
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = typeof req.params.id === 'string' ? req.params.id : req.params.id[0];

    const prompt = await prisma.prompt.findUnique({
      where: { id },
    });

    if (!prompt) {
      return res.status(404).json({ error: 'Prompt not found' });
    }

    res.json(prompt);
  } catch (error) {
    next(error);
  }
});

// POST /api/prompts - Create new prompt (Validated via Zod)
router.post('/', validate(createPromptSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, prompt, category, tags, description, isFavorite, isPinned } = req.body;

    const newPrompt = await prisma.prompt.create({
      data: {
        title,
        prompt,
        category,
        tags: tags || [],
        description: description || '',
        isFavorite: isFavorite || false,
        isPinned: isPinned || false,
      },
    });

    res.status(201).json(newPrompt);
  } catch (error) {
    next(error);
  }
});

// PUT /api/prompts/:id - Update existing prompt (Validated via Zod)
router.put('/:id', validate(updatePromptSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = typeof req.params.id === 'string' ? req.params.id : req.params.id[0];

    const updatedPrompt = await prisma.prompt.update({
      where: { id },
      data: req.body,
    });

    res.json(updatedPrompt);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/prompts/:id - Delete prompt
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = typeof req.params.id === 'string' ? req.params.id : req.params.id[0];

    await prisma.prompt.delete({
      where: { id },
    });

    res.json({ message: 'Prompt deleted successfully' });
  } catch (error) {
    next(error);
  }
});

export default router;