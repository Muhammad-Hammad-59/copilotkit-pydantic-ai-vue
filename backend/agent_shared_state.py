# Doc: shared-state, the three src/agents/shared_state_read_write.py blocks, in page order.
from pydantic import BaseModel, Field
from pydantic_ai import Agent, RunContext
from pydantic_ai.ui import StateDeps
from pydantic_ai.models.openai import OpenAIResponsesModel


class Preferences(BaseModel):
    name: str = ""
    tone: str = "casual"
    language: str = "English"
    interests: list[str] = Field(default_factory=list)


class SharedStateRWState(BaseModel):
    preferences: Preferences = Field(default_factory=Preferences)
    notes: list[str] = Field(default_factory=list)


# ADDED: _BASE_SYSTEM_PROMPT and _build_prefs_block are used on the page but never defined (NameError as published).
_BASE_SYSTEM_PROMPT = (
    "You are a helpful, concise assistant. When the user asks you to remember something, "
    "call set_notes with the FULL updated list of short notes."
)


def _build_prefs_block(prefs: Preferences) -> str:
    lines = [f"- {k}: {v}" for k, v in prefs.model_dump().items() if v]
    return ("The user's preferences (respect them):\n" + "\n".join(lines)) if lines else ""
# end ADDED


agent = Agent(
    model=OpenAIResponsesModel("gpt-6-luna"),
    deps_type=StateDeps[SharedStateRWState],
    system_prompt=_BASE_SYSTEM_PROMPT,
)


@agent.system_prompt
def _inject_preferences(
    ctx: RunContext[StateDeps[SharedStateRWState]],
) -> str:
    block = _build_prefs_block(ctx.deps.state.preferences)
    return block or ""


from ag_ui.core import EventType, StateSnapshotEvent


@agent.tool
async def set_notes(
    ctx: RunContext[StateDeps[SharedStateRWState]],
    notes: list[str],
) -> StateSnapshotEvent:
    """Replace the notes array in shared state with the full updated list."""
    ctx.deps.state.notes = list(notes)
    return StateSnapshotEvent(
        type=EventType.STATE_SNAPSHOT,
        snapshot=ctx.deps.state.model_dump(),
    )
