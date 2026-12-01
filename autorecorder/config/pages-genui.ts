/** Page group: frontend tools and generative UI. Order (and so the clip numbers) follows pages.config.ts. */
import { type PageDefinition } from '../core/types';

export const PAGES_GENUI: PageDefinition[] = [
  {
    id: 'frontend-tools', name: "Frontend Tools (Vue)", videoName: 'FrontendTools',
    docPath: 'frontend-tools', route: '/frontend-tools',
    ideFile: 'my-copilot-app/src/pages/frontend-tools/components/DashboardAgent.vue', startLine: 1, endLine: 27,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/frontend-tools/App.vue', startLine: 1, endLine: 11 },
      { filePath: 'backend/main.py', startLine: 1, endLine: 22 },
    ],
    prompt: "Show only sev1 incidents.",
    waitAfterPromptMs: 3000,
    // The doc: "Current filter" changes to sev1.
    expectUi: [{ name: 'filter-sev1', selector: 'p', text: 'Current filter: sev1' }],
  },
  {
    id: 'tool-based', name: "Components as Tools (Vue)", videoName: 'ToolBased',
    docPath: 'generative-ui/tool-based', route: '/tool-based',
    ideFile: 'my-copilot-app/src/pages/tool-based/components/AgentExperience.vue', startLine: 1, endLine: 18,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/tool-based/components/WeatherCard.vue', startLine: 1, endLine: 10 },
      { filePath: 'my-copilot-app/src/pages/tool-based/App.vue', startLine: 1, endLine: 11 },
      { filePath: 'backend/main.py', startLine: 1, endLine: 22 },
    ],
    prompt: "Show me the weather card for Paris: 21 degrees, sunny.",
    waitAfterPromptMs: 3000,
    // The doc: a card with the city, temperature and condition.
    expectUi: [{ name: 'weather-card', selector: 'article strong', text: 'Paris' }],
  },
  {
    id: 'tool-rendering', name: "Tool Call Rendering (Vue)", videoName: 'ToolRendering',
    docPath: 'generative-ui/tool-rendering', route: '/tool-rendering',
    ideFile: 'my-copilot-app/src/pages/tool-rendering/components/AgentExperience.vue', startLine: 1, endLine: 15,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/tool-rendering/components/WeatherToolCard.vue', startLine: 1, endLine: 15 },
      { filePath: 'backend/agent_tool_rendering.py', startLine: 1, endLine: 72 },
    ],
    prompt: "What is the weather in Tokyo?",
    waitAfterPromptMs: 3000,
    // The doc's card prints parameters.city, then the result.
    expectUi: [{ name: 'card-city', selector: 'article strong', text: 'Tokyo' }, { name: 'card-result', selector: 'article pre' }],
  },
  {
    id: 'mcp-apps', name: "MCP Apps (Vue)", videoName: 'McpApps',
    docPath: 'generative-ui/mcp-apps', route: '/mcp-apps',
    ideFile: 'my-copilot-app/server.runtime.ts', startLine: 25, endLine: 35,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/mcp-apps/App.vue', startLine: 1, endLine: 10 },
      { filePath: 'backend/main.py', startLine: 1, endLine: 22 },
    ],
    prompt: "Use Excalidraw to draw a simple flowchart with three boxes: Start, Process, End.",
    waitAfterPromptMs: 25000,
  },
];
