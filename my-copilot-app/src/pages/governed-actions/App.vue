<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import GovernedActionApproval from "./components/GovernedActionApproval.vue";
import GovernedActionTool from "./components/GovernedActionTool.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit, which Vite does not serve) -> harness runtime 8540 /base; agent: backend/main.py (8541), the page shows none -->
  <CopilotKitProvider runtime-url="http://localhost:8540/base/api/copilotkit">
    <GovernedActionApproval />
    <GovernedActionTool />
    <CopilotChat />
  </CopilotKitProvider>
</template>
