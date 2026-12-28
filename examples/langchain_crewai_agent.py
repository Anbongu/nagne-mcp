"""LangChain & CrewAI connector for Nagne Server Actors (Pure HTTP, $0 proxy overhead)."""
import os
import requests

APIFY_TOKEN = os.environ["APIFY_TOKEN"]
BASE_HEADERS = {
    "Authorization": f"Bearer {APIFY_TOKEN}",
    "Content-Type": "application/json",
}

def enrich_b2b_buying_signals(domains: list[str], min_score: int = 0) -> list[dict]:
    resp = requests.post(
        "https://nagne--b2b-buying-signals.apify.actor/run",
        headers=BASE_HEADERS,
        json={"mode": "full", "domains": domains, "minSignalScore": min_score},
        timeout=30,
    )
    resp.raise_for_status()
    return resp.json().get("items", [])

def search_multi_ats_jobs(domains: list[str], query: str = "", remote_only: bool = False) -> list[dict]:
    resp = requests.post(
        "https://nagne--career-site-jobs-api.apify.actor/run",
        headers=BASE_HEADERS,
        json={"mode": "full", "domains": domains, "query": query, "remoteOnly": remote_only, "maxItems": 25},
        timeout=30,
    )
    resp.raise_for_status()
    return resp.json().get("items", [])

if __name__ == "__main__":
    print(enrich_b2b_buying_signals(["stripe.com", "linear.app"]))
