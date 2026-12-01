#!/usr/bin/env bash
# HARNESS: starts Pydantic AI + Vue on its harness ports (QA-RULES §4: never 3000/8000).
#   8541 base Pydantic AI agent (backend/main.py; doc: 8000)
#   8543 page agents: tool rendering (backend/pages_genui.py)
#   8544 page agents: shared state, HITL, sub-agents (backend/pages_interact.py)
#   8540 runtime (my-copilot-app/server.runtime.ts; doc: 8200), one runtime per path prefix
#   8545 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), used by the quickstart route only
#   5180 Vite (doc: 5173)
# Keys: backend/.env (OPENAI_API_KEY), my-copilot-app/.env.intelligence (CPK_INTELLIGENCE_API_KEY, threads pages).
# Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && uv run --env-file .env main.py > ../logs/backend-8541.log 2>&1) &
(cd backend && uv run --env-file .env uvicorn pages_genui:app --port 8543 > ../logs/backend-8543.log 2>&1) &
(cd backend && uv run --env-file .env uvicorn pages_interact:app --port 8544 > ../logs/backend-8544.log 2>&1) &
cd my-copilot-app
(PORT=8540 npx tsx server.runtime.ts > ../logs/runtime-8540.log 2>&1) &
# HARNESS: the Vue quickstart's own server.ts, port 8200 -> 8545 via the doc's PORT override
(PORT=8545 npx tsx --env-file=../backend/.env server.ts > ../logs/runtime-8545.log 2>&1) &
(npm run dev > ../logs/vite-5180.log 2>&1) &
wait
