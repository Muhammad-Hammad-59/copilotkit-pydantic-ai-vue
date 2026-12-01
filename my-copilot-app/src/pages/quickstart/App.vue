<script setup lang="ts">
import { CopilotKitProvider, CopilotChat } from "@copilotkit/vue/v2";
</script>

<template>
  <!-- CHANGED: port 8200 -> 8545 (the doc's server.ts, through its own PORT override) -->
  <CopilotKitProvider
    runtime-url="http://localhost:8545/api/copilotkit"
  >
    <div style="height: 100vh">
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
