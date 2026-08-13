# 🤖 AI Prompt Library

A full-stack web application built with React, TypeScript, Node.js, Express, and PostgreSQL to create, organize, search, and manage reusable AI prompts.

---

## 🚀 Live Links

- Live Demo: https://ai-prompt-library-silk.vercel.app
- GitHub Repository: https://github.com/SwarupChoudhary2024/Ai_prompt_library

---

## ✨ Features

- Dashboard & Analytics: Overview of total prompts, favorites, categories, and recent items.
- Prompt Management: Full CRUD operations (Create, Read, Update, Delete), duplicate, pin to top, and 1-click copy to clipboard.
- Search & Filter: Real-time search by title or content, category filtering, favorites toggle, and sorting (Newest, Oldest, A → Z, Z → A).
- Import & Export: Backup and restore prompt libraries via JSON file import/export.
- Theme & Persistence: Dark and Light mode toggle with localStorage persistence and backend API synchronization.

---

## 🛠️ Tech Stack

- Frontend: React, TypeScript, Tailwind CSS
- Backend: Node.js, Express
- Database: PostgreSQL
- Deployment: Nelify

---

## 💻 Local Setup & Installation

### Prerequisites
- Node.js (v18.x or higher)
- npm or yarn

### Steps

bash
# 1. Clone the repository
git clone [https://github.com/SwarupChoudhary2024/Ai_prompt_library.git](https://github.com/SwarupChoudhary2024/Ai_prompt_library.git)
cd Ai_prompt_library

# 2. Run Frontend
cd frontend
npm install
npm run dev

# 3. Run Backend (in a separate terminal)
cd backend
npm install
npm run dev
