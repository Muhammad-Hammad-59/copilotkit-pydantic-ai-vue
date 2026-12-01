<script setup lang="ts">
// ADDED: the page shows MeetingApproval.vue and TimePickerCard.vue only, no provider or chat around it; both as in the quickstart.
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingApproval from "./components/MeetingApproval.vue";
</script>

<template>
  <CopilotKitProvider runtime-url="http://localhost:8540/hitl/api/copilotkit">
    <MeetingApproval />
    <CopilotChat />
  </CopilotKitProvider>
</template>
