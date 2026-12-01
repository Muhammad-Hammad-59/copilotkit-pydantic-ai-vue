// CHANGED: runtimes of the chat and threads pages, mounted by server.runtime.ts (8540):
//   /chat/api/copilotkit     default + my-agent -> backend/main.py (8541)
//   /threads/api/copilotkit  the Headless Threads page's server.ts (Intelligence), also used by Threads Drawer
import { HttpAgent } from "@ag-ui/client";
import { CopilotKitIntelligence, CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

try {
  process.loadEnvFile(".env.intelligence"); // CHANGED: local key file (gitignored); CI passes the env var
} catch {}

const url = process.env.AGENT_URL ?? "http://localhost:8541/";
const runtimes: Record<string, CopilotRuntime> = {
  "/chat": new CopilotRuntime({ agents: { default: new HttpAgent({ url }), "my-agent": new HttpAgent({ url }) } }),
};

const agent = new HttpAgent({ url }); // ADDED: the page's server.ts uses `agent` without defining it

async function verifyAppSession(_request: Request) {
  return { user: { id: "pydantic-ai-vue-qa-user", name: "Pydantic AI Vue QA" } }; // ADDED: never defined on the page
}

// Only with a key: a missing key must not take the other pages' runtimes down (QA-RULES 9a).
if (process.env.CPK_INTELLIGENCE_API_KEY) {
  // --- doc: Headless Threads, server.ts ---
  const runtime = new CopilotRuntime({
    agents: {
      default: agent,
      "my-agent": agent, // ADDED: Headless Threads' agent-id, never registered on the page
      support: agent, // ADDED: Threads Drawer's agent-id, never registered on the page
    },
    intelligence: new CopilotKitIntelligence({
      apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
    }),
    identifyUser: async (request) => {
      const session = await verifyAppSession(request);
      if (!session?.user) throw new Error("Unauthorized");
      return { id: session.user.id, name: session.user.name };
    },
    // Each new thread is named from its first user message.
    // For a short title from a model, pass { model: "openai/gpt-5-mini" }.
    // Set to false to disable:
    // generateThreadNames: false,
    // lockTtlSeconds: 20,
    // lockHeartbeatIntervalSeconds: 15,
    // lockKeyPrefix: "my-app",
  });
  // --- end doc ---
  runtimes["/threads"] = runtime;
} else {
  console.warn("[server.chat] CPK_INTELLIGENCE_API_KEY not set: /threads runtime not mounted");
}

export const chatListeners = Object.entries(runtimes).map(([prefix, runtime]) => ({
  prefix,
  listener: createCopilotNodeListener({ runtime, basePath: `${prefix}/api/copilotkit`, cors: true }),
}));
