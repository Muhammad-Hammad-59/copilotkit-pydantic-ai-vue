# copilotkit-pydantic-ai-vue: CopilotKit docs QA (Pydantic AI, Vue)

QA harness for https://docs.copilotkit.ai/vue/pydantic-ai. Every in-scope doc page has a route in a Vue 3 + Vite app with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

## Layout

```
backend/         Pydantic AI agents over AG-UI (Starlette, uv): main.py 8541 (base agent), pages_genui.py 8543,
                 pages_interact.py 8544; agent_*.py and app_*.py hold the pages' own code
my-copilot-app/  Vite app (5180), one folder per doc page in src/pages/<id>/ (src/App.vue routes by path);
                 server.runtime.ts (8540, one CopilotRuntime per path prefix); the quickstart's own server.ts (8545)
autorecorder/    clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/    docs snapshot used by the drift check
assignment.json  per-page status, findings and clip links
start-all.sh     starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. `backend/.env`: `OPENAI_API_KEY=...`; for the threads pages `my-copilot-app/.env.intelligence`: `CPK_INTELLIGENCE_API_KEY=...` (see `.env.example`).
2. `(cd backend && uv sync)`, `(cd my-copilot-app && npm ci)`, `(cd autorecorder && npm ci)`, then `bash start-all.sh`.
3. Open http://localhost:5180 (quickstart) or http://localhost:5180/<page id>.
4. Probe: `cd autorecorder && npx tsx ../.qa/tools/probe.mts <page-id>...`; film a working page: `npm run record -- --pages=<page-id>`.
