# Findings: CopilotKit docs, Pydantic AI + Vue

Open doc defects for https://docs.copilotkit.ai/vue/pydantic-ai (Vue 3 + Vite frontend, Pydantic AI backend over AG-UI), found by following each page verbatim in this harness. Statuses in `assignment.json` come from the team's hand test of 2026-12-03 (11 ✅, 4 ❌); Quickstart, Pausing the Agent for Input, Headless Interrupts, WebMCP and Multi-Agent Flows are not tested yet (N/A).

Stack: `@copilotkit/vue` 1.90.0, `@copilotkit/runtime` 1.90.0, `@ag-ui/client` 1.0.5, vue 3.5.46, vite 8.3.8 · `pydantic-ai-slim[ag-ui,openai]` 2.77.0, Starlette 1.10.0, uvicorn 0.55.0 · Node 26.13.1, npm 11.20.0, Python 3.13.18 · Microsoft Windows 10 Home. Docs: https://docs.copilotkit.ai/vue/pydantic-ai (snapshot 2026-12-01).

## Dev blockers

### [Multi-Agent Flows](https://docs.copilotkit.ai/vue/pydantic-ai/multi-agent-flows)

**#2** The page has no Vue code: its only snippet is React.
- **Doc:** `<CopilotKit runtimeUrl="<copilot-runtime-url>" agent="<the-name-of-the-agent>">` with a JSX comment, in a `tsx` block; no agent is shown either.
- **Result:** there is nothing a Vue reader can paste. The harness route is a hand-written stand-in (`ADDED:`).

### [Sub-agents](https://docs.copilotkit.ai/vue/pydantic-ai/multi-agent/subagents)

**#3** The delegation log, the page's main feature, has no Vue code.
- **Doc:** "with a visible delegation log"; "On the frontend, the delegation log is a reactive render of the `delegations` slot." No snippet follows. The Code tab's UI files (`page.tsx`, `delegation-log.tsx`) are React (`@copilotkit/react-core/v2`).
- **Result:** a Vue reader has nothing to render the log with. The harness route shows the chat only.

### [Shared State](https://docs.copilotkit.ai/vue/pydantic-ai/shared-state)

**#6** The page's agent code does not run as published, and shared state does not work (team test 2026-12-03).
- **Doc:** `_BASE_SYSTEM_PROMPT` and `_build_prefs_block` are never defined; the `agent.py` block imports none of `agent`, `StateDeps` or `SharedStateRWState`.
- **Error (as published):** `NameError: name '_BASE_SYSTEM_PROMPT' is not defined`.

### [Agent Read-Only Context](https://docs.copilotkit.ai/vue/pydantic-ai/shared-state/agent-readonly)

**#14** The agent does not use the read-only context the page provides (team test 2026-12-03).

### [Render agent state in your app](https://docs.copilotkit.ai/vue/pydantic-ai/shared-state/rendering-in-app)

**#4** No agent writes the canvas's `items`.
- **Doc:** "Ask the agent to mark the prototype item as done. The item's `data-done` changes to `true`." The page shows no agent and links Shared State, whose only tool, `set_notes`, writes `notes`.
- **Result:** no agent the page shows or links to has a tool that changes `items`. Confirmed by the team 2026-12-03.

## Minor notes

- **#5** Quickstart: the callout tells Pydantic AI users to "use your framework's quickstart" but has no link, and `/vue/pydantic-ai/quickstart` is this same page. The steps connect only `BuiltInAgent`. The `HttpAgent` wiring is on the sidebar's Backend page `backend/ag-ui`, and a Pydantic AI server is on HITL Overview.
- **#1** Tool Call Rendering: the agent imports a `tools` package (`get_weather_impl`, `tools.types.Flight`, ...) the page never shows; as published, `ModuleNotFoundError: No module named 'tools'`. The team marked the page working (2026-12-03).
- **#7** Tool Call Rendering: the Vue card and its schema read `city`, the agent's `get_weather` takes `location`, and `python-dotenv` is imported but never installed.
- **#8** Prebuilt Components: the `useConfigureSuggestions` snippet shows no suggestion in the chat (15 s after load). `agent-id="my-agent"` is never registered; nor are `my-agent` (Headless UI, Headless Threads) and `support` (Threads Drawer).
- **#9** HITL Overview: the agent is told to call `write_essay`, while the page's frontend tool is `schedule_meeting`.
- **#10** Sub-agents: the "State streaming" link (`/vue/pydantic-ai/shared-state/streaming`) redirects to Shared State, which says streaming is not available for PydanticAI. The page's `.md` is a 404.
- **#11** Headless Threads: `server.ts` uses `agent` and `verifyAppSession` without defining them. WebMCP: `searchOrders` is never defined.
- **#12** `zod` is imported on most tool pages, but no tested page gives an install step for it (it resolves only as a dependency of another package).

## Build-only

- **#13** `vue-tsc` fails on Governed Actions (`z.record(z.unknown())`: expected 2-3 arguments), and on the `render:` component's type on Governed Actions, HITL Overview, Pausing the Agent for Input, Headless Interrupts and Tool Call Rendering.
