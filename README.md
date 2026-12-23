# 🔥 BURNPROOF — 10,000 runaway calls, one missing budget guard, your card pays
**Paste the code that calls a paid model. BurnProof finds every unguarded paid call, simulates the furnace, forges a patch, and re-scans its own patch to prove the risk fell.**
![gallery](gallery/01-hero.png)
## Try it (30 seconds, no key, no signup)
Open the live demo, click **Runaway agent**, read the verdict, drag the furnace sliders, click **Re-scan the patch**.
## What it does
1. **Deterministic scanner** (`core.js`, runs in your browser, code never leaves the page): paid calls, unbounded loops, retry without backoff, missing token cap, missing budget guard, secrets in code — each with line + severity.
2. **Furnace simulator**: calls/minute × example cost → burn per hour/day and calls per day.
3. **Patch forge**: budget cap, token cap, timeout, circuit breaker, exponential backoff with jitter — then a re-scan proof and a downloadable audit report.
4. **Nebius layer** (`server.py`): direct Nebius Token Factory call to NVIDIA Nemotron explains findings in plain English; Tavily grounding is the planned price source. Without a key it says so and shows deterministic findings only.
## AI guardrails (the point of the product)
- Refuse-first: no paid call detected → no verdict invented.
- The model can never change the deterministic score.
- Example prices are labelled example prices, never live quotes.
- Your pasted code is not uploaded by the demo.
## Stack
Vanilla JS core (Node-tested) · Python stdlib server · Nebius Token Factory (Nemotron) · MIT
## Run locally
`python3 server.py` → http://localhost:8000 · `python3 evaluate.py` → core tests /100
With Nebius: `NEBIUS_API_KEY=... python3 server.py` (Builder Program credits).
## Honest status
Built 23 Dec 2026 for the Nebius AI Builder Hackathon ($50,000, closes 11 Mar 2027). Demo scanner + furnace + patch are live and tested. The Nebius explanation path is implemented against the Token Factory API but awaits Builder Program credit approval for a verified live call; the demo does not pretend otherwise.
