# CHANGED: base agent of every page that shows no agent. The Vue docs give none, so this is the Pydantic AI quickstart's
# main.py (docs.copilotkit.ai/pydantic-ai/quickstart) with port 8000 -> 8541.
from pydantic_ai import Agent
from pydantic_ai.ui.ag_ui import AGUIAdapter
from starlette.applications import Starlette
from starlette.requests import Request
from starlette.responses import Response
from starlette.routing import Route

agent = Agent('openai:gpt-6-luna', instructions='Be fun!')


async def run_agent(request: Request) -> Response:
    return await AGUIAdapter.dispatch_request(request, agent=agent)


app = Starlette(routes=[Route("/", run_agent, methods=["POST"])])

if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8541, reload=True)  # CHANGED: port 8541 (doc 8000; never 8000)
