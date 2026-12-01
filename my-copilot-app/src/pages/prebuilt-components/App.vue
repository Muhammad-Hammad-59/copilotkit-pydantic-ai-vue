<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import "@copilotkit/vue/styles.css";
import StarterSuggestions from "./components/StarterSuggestions.vue"; // ADDED: mounts the Starter suggestions snippet
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit, which Vite does not serve) -> harness runtime 8540 /chat; agent id "my-agent" is never registered on the page, registered in server.chat.ts -->
  <CopilotKitProvider runtime-url="http://localhost:8540/chat/api/copilotkit">
    <StarterSuggestions /><!-- ADDED -->
    <CopilotChat agent-id="my-agent" />
  </CopilotKitProvider>
</template>
