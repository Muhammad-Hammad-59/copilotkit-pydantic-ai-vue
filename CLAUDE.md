# Pydantic AI + vue harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + Pydantic AI (vue): https://docs.copilotkit.ai/vue/pydantic-ai. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **5180**: frontend (Vite)
  - **8540**: runtime (my-copilot-app/server.runtime.ts, one runtime per path prefix)
  - **8541**: base Pydantic AI agent (backend/main.py): chat, frontend tools, MCP Apps, WebMCP pages
  - **8543**: page agents: tool rendering (backend/pages_genui.py)
  - **8544**: page agents: shared state, HITL, sub-agents (backend/pages_interact.py)
  - **8545**: the Vue quickstart's own server.ts (BuiltInAgent; doc 8200), quickstart route only
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- Ports 5173 / 8200 / 8000 overridden; one CopilotRuntime per path prefix (`/<page>/api/copilotkit`) on 8540.
- The Vue quickstart's steps only set up BuiltInAgent: the runtime's HttpAgents and the agents behind them are harness wiring.
- Env files: `backend/.env` (`OPENAI_API_KEY`), `my-copilot-app/.env.intelligence` (`CPK_INTELLIGENCE_API_KEY`, threads pages).
- `vite` dev never type-checks: `vue-tsc` / `vite build` errors are build-only findings.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
