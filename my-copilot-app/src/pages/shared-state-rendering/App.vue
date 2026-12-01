<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import Canvas from "./components/Canvas.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit, which Vite does not serve) -> harness runtime 8540 /shared-state; the page shows no agent and links Shared State for it, so this is that page's agent (8544) -->
  <CopilotKitProvider runtime-url="http://localhost:8540/shared-state/api/copilotkit">
    <div class="app-shell">
      <Canvas />
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
