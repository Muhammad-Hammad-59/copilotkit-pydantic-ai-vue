<script setup lang="ts">
// ADDED: the snippet is template-only; script and imports so it compiles.
import { CopilotChat, CopilotChatInput } from "@copilotkit/vue/v2";
</script>

<template>
<CopilotChat>
  <template #input="inputProps">
    <CopilotChatInput
      v-bind="inputProps"
      :mode="inputProps.inputMode"
      :tools-menu="inputProps.inputToolsMenu"
      :show-disclaimer="true"
    >
      <template #disclaimer>
        <p class="support-disclaimer">Responses may be inaccurate.</p>
      </template>
    </CopilotChatInput>
  </template>
</CopilotChat>
</template>
