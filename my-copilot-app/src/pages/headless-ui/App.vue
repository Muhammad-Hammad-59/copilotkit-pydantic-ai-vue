<script setup lang="ts">
// ADDED: the provider snippet is template-only; script and imports so it compiles.
import { CopilotChatConfigurationProvider, CopilotKitProvider } from "@copilotkit/vue/v2";
import HeadlessChat from "./HeadlessChat.vue";
</script>

<template>
<!-- CHANGED: runtime-url (doc: /api/copilotkit) -> harness runtime 8540 /chat, which registers "my-agent" -->
<CopilotKitProvider runtime-url="http://localhost:8540/chat/api/copilotkit">
  <CopilotChatConfigurationProvider agent-id="my-agent">
    <HeadlessChat />
  </CopilotChatConfigurationProvider>
</CopilotKitProvider>
</template>
