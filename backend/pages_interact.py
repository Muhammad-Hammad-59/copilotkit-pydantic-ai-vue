# CHANGED: shared state, human-in-the-loop and sub-agents page agents on 8544, one mount per page.
from harness_serve import group_app

app = group_app("pages_interact", [
    ("/shared-state", "app_shared_state", "app", True),  # shared-state (also used by shared-state/rendering-in-app)
    ("/hitl", "app_hitl", "app", True),  # human-in-the-loop
    ("/subagents", "app_subagents", "app", True),  # multi-agent/subagents
])
