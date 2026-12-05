# Game AI Registry

Status: candidate inventory, not verified integrations. 12 entries, including two distributions of one engine. Shared organisational brain research; no autonomous external actions or paid compute.

| Candidate | Role | Status |
|---|---|---|
| Fairy-Stockfish | Specialist engine | Repository identified |
| fairy-stockfish.wasm | Browser engine distribution | Repository identified |
| Ludii | General game framework | Repository identified |
| webllm | Browser inference | Repository identified |
| llm-council | Collective decisions | Repository identified |
| OpenResearch | Strategy discovery | Candidate |
| AI Scientist | Hypothesis and experiment | Candidate |
| RCI | Recursive collective reasoning | Candidate |
| Evolu | Multi-agent societies | Candidate |
| Letta | Persistent memory | Candidate |
| VERA | Verified reasoning | Candidate |
| dr-tulu2 | Research-assisted decisions | Candidate |

## Adapter contract
Input: game ID, rules version, observable state, legal actions, player ID, seed, time/token budget. Output: legal action ID, optional rationale, resource usage. Game engine validates every action; illegal moves recorded. Hidden information must never be exposed. Agents cannot modify the referee or benchmark. Separate training and held-out evaluation; freeze versions and record provenance. No network or shell access during matches unless separately approved and isolated.

## Benchmark sequence
1. Deterministic random and heuristic baselines; chess, checkers and backgammon where rules engines are available.
2. Specialist engine and browser model adapters; repeat with fixed seeds and paired seats.
3. Scientific agents develop strategies offline in bounded sandboxes; submit frozen policies or move proposals via adapter. Compare against equal-budget baselines.
4. Council and memory agents; test transfer to unfamiliar games, cooperation and partial observability.

Metrics: win/draw/loss, illegal moves, time, tokens, compute cost, learning curves, held-out transfer, reproducibility. Report uncertainty and separate specialist skill from general intelligence. No claim of scientific or general intelligence based solely on game performance.

Integration gate: verify repository identity, license, dependencies, security, adapter tests and runtime requirements before enabling each candidate. No merges or purchases without approval.
