<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit, which Vite does not serve) -> harness runtime 8540 /tool-rendering; agent: the page's agent.py, backend/pages_genui.py (8543) -->
  <CopilotKitProvider runtime-url="http://localhost:8540/tool-rendering/api/copilotkit"><AgentExperience /></CopilotKitProvider>
</template>
