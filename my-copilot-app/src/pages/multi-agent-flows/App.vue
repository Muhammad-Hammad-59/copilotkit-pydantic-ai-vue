<script setup lang="ts">
// ADDED: hand-written Vue stand-in. The page's only code is React (<CopilotKit runtimeUrl agent>, verbatim in
// doc-snippet.tsx.txt); it has no Vue code and no agents. The stand-in does not change that finding.
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <CopilotKitProvider runtime-url="http://localhost:8540/chat/api/copilotkit">
    <CopilotChat agent-id="my-agent" />
  </CopilotKitProvider>
</template>
