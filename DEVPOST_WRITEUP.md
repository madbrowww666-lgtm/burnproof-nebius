# BURNPROOF — Devpost writeup (draft, not submitted)
**Hook:** 10,000 runaway calls. One missing budget guard. Your card pays. BurnProof audits the code that calls paid AI models before the invoice does.
**Inspiration:** Agent demos loop overnight; indie and UMKM builders wake up to four-figure bills from one missing cap. The strongest Nebius-field projects (Veil, AgentKernel, Gatekeeper) win on evidence numbers and refuse-first guardrails — BurnProof applies that pattern to the builder's own wallet.
**What it does:** Paste code → deterministic scan (paid calls, unbounded loops, retry without backoff, missing token/budget caps, secrets) with line numbers → furnace simulator (burn/hour/day) → generated guard patch → re-scan proof that risk fell → downloadable audit report. A Nebius Token Factory Nemotron layer explains findings; Tavily grounds pricing.
**How we built it:** Vanilla JS deterministic core shared by browser and Node tests, Python stdlib server, direct Token Factory API, MIT repo, keyless demo.
**Challenges:** Making the demo finish in front of judges with zero keys while keeping the Nebius path real, and refusing verdicts instead of inventing risk.
**Accomplishments:** Re-scan proof loop, refuse-first verdicts, evaluate.py core tests at 100/100, honest labelled example prices.
**What's next:** Builder Program credits → verified live Nemotron explanations + Tavily price grounding; GitHub Action mode; per-provider price tables.
**Guardrails:** Code stays in the browser in demo mode; model never changes the score; no live-price claims without grounding.
