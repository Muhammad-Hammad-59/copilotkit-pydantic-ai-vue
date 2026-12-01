<script setup lang="ts">
// ADDED: the page shows SupportChat.vue (two versions) and a disclaimer snippet, but no provider around them.
// (no query) welcome screen / ?assistant assistant message / ?disclaimer input disclaimer
import { ref } from "vue";
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import SupportChatWelcome from "./SupportChatWelcome.vue";
import SupportChat from "./SupportChat.vue";
import SupportChatDisclaimer from "./SupportChatDisclaimer.vue";
const variant = ref(location.search.slice(1));
</script>

<template>
  <CopilotKitProvider runtime-url="http://localhost:8540/chat/api/copilotkit">
    <div style="height: 100vh">
      <SupportChat v-if="variant === 'assistant'" />
      <SupportChatDisclaimer v-else-if="variant === 'disclaimer'" />
      <SupportChatWelcome v-else />
    </div>
  </CopilotKitProvider>
</template>
