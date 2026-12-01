/**
 * One entry per tested doc page of https://docs.copilotkit.ai/vue/pydantic-ai, in the order the clips are
 * numbered. docUrl, demoUrl and the filename are derived from project.config.ts. One Vite app (5180), one root per
 * route. Quickstart: its own server.ts (BuiltInAgent, 8545). Other pages: server.runtime.ts (8540), HttpAgents to
 * this repo's Pydantic AI agents (8541, 8543, 8544). id = assignment.json pages[].id, route = App.vue route.
 */
import { definePages } from '../core/types';
import { PAGES_CHAT } from './pages-chat';
import { PAGES_GENUI } from './pages-genui';
import { PAGES_INTERACT } from './pages-interact';

export const SKIP_RECORDING: Record<string, string> = {};

export const PAGES = definePages([
  {
    id: 'quickstart',
    name: 'Quickstart (Vue)',
    videoName: 'Quickstart',
    docPath: '',
    route: '/',
    ideFile: 'my-copilot-app/VERSIONS.md',
    startLine: 6,
    endLine: 20,
    extraTabs: [
      { filePath: 'my-copilot-app/server.ts', startLine: 1, endLine: 26 },
      { filePath: 'my-copilot-app/src/main.ts', startLine: 1, endLine: 5 },
      { filePath: 'my-copilot-app/src/pages/quickstart/App.vue', startLine: 1, endLine: 14 },
    ],
    prompt: 'Tell me in one sentence what this app can do.',
    waitAfterPromptMs: 3000,
  },
  ...PAGES_CHAT,
  ...PAGES_GENUI,
  ...PAGES_INTERACT,
]);
