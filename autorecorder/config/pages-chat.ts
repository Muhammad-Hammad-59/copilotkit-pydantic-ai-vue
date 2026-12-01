/** Page group: chat and threads. Order (and so the clip numbers) follows pages.config.ts. */
import { type PageDefinition } from '../core/types';

export const PAGES_CHAT: PageDefinition[] = [
  {
    id: 'prebuilt-components', name: "Prebuilt Components (Vue)", videoName: 'PrebuiltComponents',
    docPath: 'prebuilt-components', route: '/prebuilt-components',
    ideFile: 'my-copilot-app/src/pages/prebuilt-components/App.vue', startLine: 1, endLine: 13,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/prebuilt-components/components/StarterSuggestions.vue', startLine: 1, endLine: 10 },
      { filePath: 'backend/main.py', startLine: 1, endLine: 22 },
    ],
    prompt: "Tell me in one sentence what you can help with.",
    waitAfterPromptMs: 3000,
  },
  {
    id: 'slots', name: "Slots (Subcomponents) (Vue)", videoName: 'Slots',
    docPath: 'custom-look-and-feel/slots', route: '/slots',
    ideFile: 'my-copilot-app/src/pages/slots/SupportChatWelcome.vue', startLine: 1, endLine: 16,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/slots/SupportChat.vue', startLine: 1, endLine: 27 },
      { filePath: 'my-copilot-app/src/pages/slots/SupportChatDisclaimer.vue', startLine: 1, endLine: 21 },
    ],
    prompt: "Show my open tickets",
    waitAfterPromptMs: 3000,
  },
  {
    id: 'headless-ui', name: "Fully Headless UI (Vue)", videoName: 'HeadlessUi',
    docPath: 'custom-look-and-feel/headless-ui', route: '/headless-ui',
    ideFile: 'my-copilot-app/src/pages/headless-ui/HeadlessChat.vue', startLine: 1, endLine: 37,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/headless-ui/App.vue', startLine: 1, endLine: 14 },
    ],
    prompt: "Say hello in one short sentence.",
    waitAfterPromptMs: 3000,
  },
  {
    id: 'threads-drawer', name: "Threads Drawer (Vue)", videoName: 'ThreadsDrawer',
    docPath: 'prebuilt-components/copilot-threads-drawer', route: '/threads-drawer',
    ideFile: 'my-copilot-app/src/pages/threads-drawer/App.vue', startLine: 1, endLine: 28,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/threads-drawer/components/NewConversationButton.vue', startLine: 1, endLine: 13 },
    ],
    prompt: "Hi, remember that my favourite colour is teal.",
    waitAfterPromptMs: 3000,
  },
  {
    id: 'headless-threads', name: "Headless Threads (Vue)", videoName: 'HeadlessThreads',
    docPath: 'headless-threads', route: '/headless-threads',
    ideFile: 'my-copilot-app/src/pages/headless-threads/components/ThreadSidebar.vue', startLine: 1, endLine: 31,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/headless-threads/App.vue', startLine: 1, endLine: 20 },
      { filePath: 'my-copilot-app/server.chat.ts', startLine: 25, endLine: 48 },
    ],
    prompt: "Hi, start a new thread about tide pools.",
    waitAfterPromptMs: 3000,
  },
];
