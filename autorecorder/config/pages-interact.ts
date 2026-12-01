/** Page group: shared state, human-in-the-loop, WebMCP, multi-agent. Order (and so the clip numbers) follows pages.config.ts. */
import { type PageDefinition } from '../core/types';

export const PAGES_INTERACT: PageDefinition[] = [
  {
    id: 'shared-state', name: "Shared State (Vue)", videoName: 'SharedState',
    docPath: 'shared-state', route: '/shared-state',
    ideFile: 'my-copilot-app/src/pages/shared-state/components/SharedWorkspace.vue', startLine: 1, endLine: 36,
    extraTabs: [
      { filePath: 'backend/agent_shared_state.py', startLine: 1, endLine: 61 },
      { filePath: 'backend/app_shared_state.py', startLine: 1, endLine: 17 },
      { filePath: 'my-copilot-app/src/pages/shared-state/App.vue', startLine: 1, endLine: 12 },
    ],
    prompt: "Please remember that my favourite colour is green.",
    waitAfterPromptMs: 4000,
    // The doc: agent-written notes show in the list.
    expectUi: [{ name: 'note-listed', selector: 'li', text: 'green' }],
  },
  {
    id: 'shared-state-rendering', name: "Render agent state in your app (Vue)", videoName: 'SharedStateRendering',
    docPath: 'shared-state/rendering-in-app', route: '/shared-state-rendering',
    ideFile: 'my-copilot-app/src/pages/shared-state-rendering/components/Canvas.vue', startLine: 1, endLine: 53,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/shared-state-rendering/App.vue', startLine: 1, endLine: 14 },
    ],
    prompt: "Mark the prototype item as done.",
    waitAfterPromptMs: 8000,
    // The doc: the item's data-done changes to true.
    expectUi: [{ name: 'prototype-done', selector: 'li[data-done="true"]', text: 'Build a prototype' }],
  },
  {
    id: 'shared-state-readonly', name: "Agent Read-Only Context (Vue)", videoName: 'SharedStateReadonly',
    docPath: 'shared-state/agent-readonly', route: '/shared-state-readonly',
    ideFile: 'my-copilot-app/src/pages/shared-state-readonly/components/WorkspaceContext.vue', startLine: 1, endLine: 15,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/shared-state-readonly/App.vue', startLine: 1, endLine: 12 },
      { filePath: 'backend/main.py', startLine: 1, endLine: 22 },
    ],
    prompt: "Which workspace is active?",
    waitAfterPromptMs: 3000,
  },
  {
    id: 'hitl', name: "HITL Overview (Vue)", videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: '/hitl',
    ideFile: 'my-copilot-app/src/pages/hitl/components/MeetingApproval.vue', startLine: 1, endLine: 17,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/hitl/components/TimePickerCard.vue', startLine: 1, endLine: 18 },
      { filePath: 'backend/app_hitl.py', startLine: 1, endLine: 22 },
    ],
    prompt: "Schedule a meeting about onboarding with Sam.",
    waitAfterPromptMs: 5000,
  },
  {
    id: 'use-interrupt', name: "Pausing the Agent for Input (Vue)", videoName: 'UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: '/use-interrupt',
    ideFile: 'my-copilot-app/src/pages/use-interrupt/components/MeetingTool.vue', startLine: 1, endLine: 16,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/use-interrupt/components/MeetingPicker.vue', startLine: 1, endLine: 21 },
      { filePath: 'my-copilot-app/src/pages/use-interrupt/App.vue', startLine: 1, endLine: 11 },
      { filePath: 'backend/main.py', startLine: 1, endLine: 22 },
    ],
    prompt: "Book a call about onboarding.",
    waitAfterPromptMs: 5000,
  },
  {
    id: 'headless-interrupts', name: "Headless Interrupts (Vue)", videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: '/headless-interrupts',
    ideFile: 'my-copilot-app/src/pages/headless-interrupts/components/HeadlessApprovalPanel.vue', startLine: 1, endLine: 28,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/headless-interrupts/components/ApprovalBridge.vue', startLine: 1, endLine: 22 },
      { filePath: 'my-copilot-app/src/pages/headless-interrupts/approval-store.ts', startLine: 1, endLine: 7 },
      { filePath: 'my-copilot-app/src/pages/headless-interrupts/App.vue', startLine: 1, endLine: 12 },
      { filePath: 'backend/main.py', startLine: 1, endLine: 22 },
    ],
    prompt: "Ask for my approval to delete the old backups.",
    waitAfterPromptMs: 5000,
  },
  {
    id: 'governed-actions', name: "Governed Action Approval UI (Vue)", videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: '/governed-actions',
    ideFile: 'my-copilot-app/src/pages/governed-actions/components/GovernedActionTool.vue', startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/governed-actions/components/GovernedActionCard.vue', startLine: 1, endLine: 44 },
      { filePath: 'my-copilot-app/src/pages/governed-actions/components/GovernedActionApproval.vue', startLine: 1, endLine: 58 },
      { filePath: 'my-copilot-app/src/pages/governed-actions/App.vue', startLine: 1, endLine: 14 },
      { filePath: 'backend/main.py', startLine: 1, endLine: 22 },
    ],
    prompt: "Send an email to bob at example dot com saying hi. Before sending, call approve_governed_action with id a1, summary Send email to Bob, tool send_email, reference POL-7, verdict require_approval.",
    waitAfterPromptMs: 5000,
  },
  {
    id: 'webmcp', name: "WebMCP (Vue)", videoName: 'WebMcp',
    docPath: 'webmcp', route: '/webmcp',
    ideFile: 'my-copilot-app/src/pages/webmcp/components/OrderSearch.vue', startLine: 1, endLine: 23,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/webmcp/App.vue', startLine: 1, endLine: 12 },
      { filePath: 'backend/main.py', startLine: 1, endLine: 22 },
    ],
    prompt: "Use the searchOrders tool to find my open orders.",
    waitAfterPromptMs: 5000,
  },
  {
    id: 'multi-agent-flows', name: "Multi-Agent Flows (Vue)", videoName: 'MultiAgentFlows',
    docPath: 'multi-agent-flows', route: '/multi-agent-flows',
    ideFile: 'my-copilot-app/src/pages/multi-agent-flows/App.vue', startLine: 1, endLine: 11,
    extraTabs: [
      { filePath: 'backend/main.py', startLine: 1, endLine: 22 },
    ],
    prompt: "Say hello in one short sentence.",
    waitAfterPromptMs: 3000,
  },
  {
    id: 'subagents', name: "Sub-agents (Vue)", videoName: 'SubAgents',
    docPath: 'multi-agent/subagents', route: '/subagents',
    ideFile: 'backend/agent_subagents.py', startLine: 1, endLine: 250,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/subagents/App.vue', startLine: 1, endLine: 11 },
    ],
    prompt: "Write a short paragraph about why the sky is blue.",
    waitAfterPromptMs: 15000,
  },
];
