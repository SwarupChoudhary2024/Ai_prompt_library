import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const samplePrompts = [
  {
    title: 'React Custom Hook Generator',
    prompt: 'Write a custom React hook in TypeScript that handles window resizing and returns width and height.',
    category: 'Coding',
    tags: ['React', 'TypeScript', 'Hooks'],
    description: 'Generates responsive design helper hooks.',
    isFavorite: true,
    isPinned: true,
    order: 0,
  },
  {
    title: 'SQL Join Query Builder',
    prompt: 'Write a PostgreSQL query using LEFT JOIN to get all users along with their order counts.',
    category: 'SQL',
    tags: ['Database', 'Postgres', 'SQL'],
    description: 'Relational data aggregation prompt.',
    isFavorite: false,
    isPinned: false,
    order: 1,
  },
  {
    title: 'Cold Outreach Email Template',
    prompt: 'Draft a short, compelling cold outreach email to prospective B2B clients offering IT recruitment services.',
    category: 'Email',
    tags: ['Outreach', 'B2B', 'Sales'],
    description: 'Professional client acquisition draft.',
    isFavorite: true,
    isPinned: false,
    order: 2,
  },
];

async function main() {
  console.log('Seeding database...');
  await prisma.prompt.deleteMany({}); // Clears existing non-compliant data
  
  for (const p of samplePrompts) {
    await prisma.prompt.create({ data: p });
  }
  
  console.log('Database successfully seeded!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });