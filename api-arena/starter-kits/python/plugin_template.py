"""
TODO: describe the provider here, e.g.
"Weather plugin -- Open-Meteo, no API key required. https://open-meteo.com/en/docs"
"""
import requests

BASE_URL = "https://api.example.com/v1/thing"  # TODO


def fetch(params: dict, http=requests) -> dict:
    """Call the upstream provider and return its raw JSON response.

    `http` defaults to the `requests` module but can be swapped for a fake
    in tests -- mirrors the `fetchImpl` injection point in the JS contract.
    """
    # TODO: build the upstream URL/params from `params`
    response = http.get(BASE_URL, params={"id": params.get("id")})
    response.raise_for_status()
    return response.json()


def normalize(raw: dict) -> dict:
    """Map the provider's raw response into the shared {source, data} shape."""
    return {
        "source": "example-provider",  # TODO
        "data": {
            # TODO: whatever fields matter for this category
        },
    }


PLUGIN = {
    "id": "example",              # TODO
    "category": "example",        # TODO
    "providers": ["example-provider"],  # TODO
    "rate_limit_per_minute": 30,  # TODO
    "cache_ttl_ms": 60_000,       # TODO
    "fetch": fetch,
    "normalize": normalize,
}
