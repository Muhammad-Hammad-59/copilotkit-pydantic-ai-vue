<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit, which Vite does not serve) -> harness runtime 8540 /tool-based; agent: backend/main.py (8541), the page shows none -->
  <CopilotKitProvider runtime-url="http://localhost:8540/tool-based/api/copilotkit">
    <AgentExperience />
  </CopilotKitProvider>
</template>
