# AI Placement Preparation Platform

Scaffolded full-stack project (React + Tailwind, Node.js + Express, MongoDB, JWT, OpenAI/Gemini AI stubs).

Quick start:

Backend:

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

To seed demo data you can either run a local MongoDB or provide a cloud Mongo URI:

Local (Homebrew):

```bash
# install Homebrew if needed: https://brew.sh/
brew tap mongodb/brew
brew install mongodb-community@6.0
brew services start mongodb-community@6.0
```

Or use Docker Desktop and run `docker-compose up -d` in project root.

Once Mongo is available, seed demo data:

```bash
cd backend
npm run seed
```

Lint & Test

Run linters for quick code checks:

```bash
# Backend
cd backend
npm run lint

# Frontend
cd ../frontend
npm run lint
```

Run the basic placeholder tests (no test runner configured yet):

```bash
cd backend && npm run test
cd ../frontend && npm run test
```

Next steps: start Mongo (Docker or local) and run the seed, then open the frontend at http://localhost:5173 and the backend at http://localhost:4000.

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Configure `OPENAI_API_KEY`, `MONGO_URI`, and optional `JUDGE0` variables in `.env`.
