<script setup lang="ts">
import {
  CopilotChat,
  CopilotChatConfigurationProvider,
  CopilotKitProvider,
} from "@copilotkit/vue/v2";
import ThreadSidebar from "./components/ThreadSidebar.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit, which Vite does not serve) -> harness runtime 8540 /threads; the page's server.ts is in server.chat.ts -->
  <CopilotKitProvider runtime-url="http://localhost:8540/threads/api/copilotkit">
    <CopilotChatConfigurationProvider agent-id="my-agent">
      <div class="flex" style="height: 100dvh">
        <ThreadSidebar />
        <CopilotChat />
      </div>
    </CopilotChatConfigurationProvider>
  </CopilotKitProvider>
</template>
