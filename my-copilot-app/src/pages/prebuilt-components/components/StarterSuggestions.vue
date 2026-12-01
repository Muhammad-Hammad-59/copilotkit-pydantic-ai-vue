<script setup lang="ts">
// ADDED: the page shows only the call ("inside a child component of CopilotKitProvider"); file and import around it.
import { useConfigureSuggestions } from "@copilotkit/vue/v2";

useConfigureSuggestions({
  suggestions: [{ title: "Summarize", message: "Summarize this page" }],
});
</script>

<template></template>
