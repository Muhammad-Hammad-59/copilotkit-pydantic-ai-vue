# CHANGED: the page does not show how its agent is served: served like the quickstart, with fresh StateDeps per request
# as the Shared State page does.
from pydantic_ai.ui import StateDeps

from agent_tool_rendering import SalesTodosState, agent
from harness_serve import serve

app = serve(agent, deps=lambda: StateDeps(SalesTodosState()))
