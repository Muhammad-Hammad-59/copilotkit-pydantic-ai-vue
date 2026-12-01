<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingTool from "./components/MeetingTool.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit, which Vite does not serve) -> harness runtime 8540 /base; agent: backend/main.py (8541), the page shows none -->
  <CopilotKitProvider runtime-url="http://localhost:8540/base/api/copilotkit">
    <MeetingTool />
  </CopilotKitProvider>
</template>
