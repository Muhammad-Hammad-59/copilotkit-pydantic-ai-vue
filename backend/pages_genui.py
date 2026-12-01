# CHANGED: generative UI page agents on 8543, one mount per page.
from harness_serve import group_app

app = group_app("pages_genui", [
    ("/tool-rendering", "app_tool_rendering", "app", True),  # generative-ui/tool-rendering
])
