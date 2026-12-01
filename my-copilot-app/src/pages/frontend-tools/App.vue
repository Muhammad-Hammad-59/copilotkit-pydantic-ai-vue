<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import DashboardAgent from "./components/DashboardAgent.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit, which Vite does not serve) -> harness runtime 8540 /frontend-tools; agent: backend/main.py (8541), the page shows none -->
  <CopilotKitProvider runtime-url="http://localhost:8540/frontend-tools/api/copilotkit">
    <DashboardAgent />
  </CopilotKitProvider>
</template>
