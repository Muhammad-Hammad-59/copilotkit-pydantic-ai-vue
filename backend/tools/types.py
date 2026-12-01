# ADDED: stand-in. The Vue Tool Call Rendering page imports the `tools` package but shows none of it (no Code tab).
# Same file as the pydantic-ai/react harness; its own note on where it came from follows (there, "the page" is the React page).
# ADDED: tools/types.py is imported by agent.py (`from tools.types import Flight`), get_weather.py and
# search_flights.py, and never shown. Minimal TypedDicts with the fields those files use (JSON-serialisable).
from typing import TypedDict


class WeatherResult(TypedDict):  # ADDED
    city: str
    temperature: int
    humidity: int
    wind_speed: int
    feels_like: int
    conditions: str


class Flight(TypedDict, total=False):  # ADDED: fields listed in agent.py's search_flights docstring
    airline: str
    airlineLogo: str
    flightNumber: str
    origin: str
    destination: str
    date: str
    departureTime: str
    arrivalTime: str
    duration: str
    status: str
    statusColor: str
    price: str
    currency: str
