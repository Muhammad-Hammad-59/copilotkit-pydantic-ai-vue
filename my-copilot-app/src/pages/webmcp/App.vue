<script setup lang="ts">
// ADDED: the page shows OrderSearch.vue only, no provider or chat around it; both as in the quickstart.
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import OrderSearch from "./components/OrderSearch.vue";
</script>

<template>
  <CopilotKitProvider runtime-url="http://localhost:8540/base/api/copilotkit">
    <OrderSearch />
    <CopilotChat />
  </CopilotKitProvider>
</template>
