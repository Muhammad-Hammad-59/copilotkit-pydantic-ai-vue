<script setup lang="ts">
// HARNESS: one Vite app, one root per doc page, chosen by path (the docs' main.ts mounts ./App.vue). Each page is a
// folder in ./pages/ (same id as assignment.json) holding the doc's own files at the doc's own relative paths.
import { defineAsyncComponent } from "vue";
import QuickstartApp from "./pages/quickstart/App.vue";
const page = (l: () => Promise<any>) => defineAsyncComponent(l);
const routes: Record<string, unknown> = {
  "/": QuickstartApp,
  "/quickstart": QuickstartApp,
  "/prebuilt-components": page(() => import("./pages/prebuilt-components/App.vue")),
  "/slots": page(() => import("./pages/slots/App.vue")),
  "/headless-ui": page(() => import("./pages/headless-ui/App.vue")),
  "/threads-drawer": page(() => import("./pages/threads-drawer/App.vue")),
  "/headless-threads": page(() => import("./pages/headless-threads/App.vue")),
  "/frontend-tools": page(() => import("./pages/frontend-tools/App.vue")),
  "/tool-based": page(() => import("./pages/tool-based/App.vue")),
  "/tool-rendering": page(() => import("./pages/tool-rendering/App.vue")),
  "/mcp-apps": page(() => import("./pages/mcp-apps/App.vue")),
  "/shared-state": page(() => import("./pages/shared-state/App.vue")),
  "/shared-state-rendering": page(() => import("./pages/shared-state-rendering/App.vue")),
  "/shared-state-readonly": page(() => import("./pages/shared-state-readonly/App.vue")),
  "/hitl": page(() => import("./pages/hitl/App.vue")),
  "/use-interrupt": page(() => import("./pages/use-interrupt/App.vue")),
  "/headless-interrupts": page(() => import("./pages/headless-interrupts/App.vue")),
  "/governed-actions": page(() => import("./pages/governed-actions/App.vue")),
  "/webmcp": page(() => import("./pages/webmcp/App.vue")),
  "/multi-agent-flows": page(() => import("./pages/multi-agent-flows/App.vue")),
  "/subagents": page(() => import("./pages/subagents/App.vue")),
};
const Root = routes[location.pathname.replace(/\/$/, "") || "/"] ?? QuickstartApp;
</script>
<template><component :is="Root" /></template>
