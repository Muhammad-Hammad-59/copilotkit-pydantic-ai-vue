<script setup lang="ts">
// ADDED: provider + chat as in the quickstart. The page has no Vue code: its Code tab's UI files (page.tsx,
// delegation-log.tsx) are React, so there is no delegation log here.
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <CopilotKitProvider runtime-url="http://localhost:8540/subagents/api/copilotkit">
    <CopilotChat />
  </CopilotKitProvider>
</template>
