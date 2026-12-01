// CHANGED: the Vue quickstart registers only BuiltInAgent. This is its server.ts (createCopilotNodeListener) with
// HttpAgents to this repo's Pydantic AI agents instead (HttpAgent wiring: the docs' backend/ag-ui page).
// One CopilotRuntime per path prefix, port 8540 (doc: 8200). Chat and threads prefixes: server.chat.ts.
import { createServer } from "node:http";
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { chatListeners } from "./server.chat";

const BASE = process.env.AGENT_URL ?? "http://localhost:8541/"; // backend/main.py
const GENUI = "http://localhost:8543"; // backend/pages_genui.py
const INTERACT = "http://localhost:8544"; // backend/pages_interact.py

// prefix -> agent URL, plus the agent id a page uses when it is not "default"
const RUNTIMES: Record<string, { url: string; id?: string; options?: Record<string, unknown> }> = {
  "/base": { url: BASE }, // agent-readonly, useInterrupt, headless interrupts, governed actions, WebMCP
  "/frontend-tools": { url: BASE },
  "/tool-based": { url: BASE },
  "/tool-rendering": { url: `${GENUI}/tool-rendering/` },
  "/shared-state": { url: `${INTERACT}/shared-state/`, id: "workspace" },
  "/hitl": { url: `${INTERACT}/hitl/` },
  "/subagents": { url: `${INTERACT}/subagents/` },
};
// Doc (MCP Apps, server.ts): the mcpApps block. The doc's `agent` is never defined: an HttpAgent stands in.
const mcpOptions = {
  mcpApps: {
    servers: [
      {
        type: "http",
        url: process.env.MCP_URL ?? "https://mcp.excalidraw.com/mcp", // CHANGED: doc placeholder https://mcp.example.com/mcp; Excalidraw is the page's own example server
        serverId: "support-tools",
      },
    ],
  },
};
RUNTIMES["/mcp-apps"] = { url: BASE, options: mcpOptions };

const listeners = Object.entries(RUNTIMES).map(([prefix, { url, id, options }]) => ({
  prefix,
  listener: createCopilotNodeListener({
    runtime: new CopilotRuntime({
      ...options,
      agents: { default: new HttpAgent({ url }), ...(id ? { [id]: new HttpAgent({ url }) } : {}) },
    }),
    basePath: `${prefix}/api/copilotkit`,
    cors: true,
  }),
}));
// /api/copilotkit with no prefix: the base agent, also the health check.
listeners.push(...chatListeners, {
  prefix: "",
  listener: createCopilotNodeListener({
    runtime: new CopilotRuntime({ agents: { default: new HttpAgent({ url: BASE }) } }),
    basePath: "/api/copilotkit",
    cors: true,
  }),
});

const port = Number(process.env.PORT ?? 8540);

createServer((req, res) => {
  const hit = listeners.find((l) => (req.url ?? "").startsWith(`${l.prefix}/api/copilotkit`));
  if (!hit) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  return hit.listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
