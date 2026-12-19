# 3. Seven-layer coverage matrix

> Pre-implementation readiness audit, 19 December 2026. Read-only: nothing was built, changed, deployed or switched during it.
> Rating rule: none of the 18 agents exists as an implementation. Each layer is rated on what exists today that the agent would run on. An approved profile counts as documented only.

| Agent | L1 | L2 | L3 | L4 | L5 | L6 | L7 | Verdict |
|---|---|---|---|---|---|---|---|---|
| **Sofia** (The House) | PI | PI | PI | PI | DO | PI | DO | Needs substantial development |
| **Ela** (Business Analyst) | DO | PI | PI | PI | DO | PI | DO | Needs substantial development |
| **Alma** (Content Planner) | DO | PI | DO | PI | DO | MI | DO | Needs substantial development |
| **Kira** (Growth Strategist) | DO | MI | MI | MI | DO | MI | DO | Not yet technically defined |
| **Mia** (Writer) | DO | PI | PI | PI | DO | PI | DO | Needs substantial development |
| **Lea** (Art Director) | DO | PI | PI | PI | DO | PI | PI | Needs targeted development |
| **Dan** (Video Editor) | DO | PI | PI | VW | DO | PI | PI | Needs targeted development |
| **Emil** (Psychology Advisor) | PI | PI | DO | IU | DO | PI | DO | Needs targeted development |
| **Iris** (Market and Trend Analyst) | DO | PI | PI | PI | DO | PI | DO | Needs substantial development |
| **Vivienne** (Product Planner) | DO | PI | PI | PI | DO | PI | DO | Needs substantial development |
| **Zoja** (Product Builder) | PI | PI | PI | PI | PI | PI | PI | Needs targeted development |
| **Bela** (Colouring Book Producer) | DO | PI | PI | PI | PI | PI | PI | Needs targeted development |
| **Ema** (Designer) | DO | PI | PI | PI | DO | PI | DO | Needs substantial development |
| **Hana** (Listing Writer) | PI | PI | IU | PI | PI | PI | PI | Needs targeted development |
| **Luna** (Social Content) | PI | PI | PI | PI | PI | PI | DO | Needs targeted development |
| **Rea** (Social Content) | PI | PI | PI | PI | PI | PI | DO | Needs targeted development |
| **Olia** (Outreach) | PI | PI | IU | VW | PI | PI | PI | Needs targeted development |
| **Petra** (Shop Operator) | DO | PI | PI | MI | DO | PI | DO | Needs substantial development |

Legend: VW verified working · IU implemented, untested · PI partially implemented · DO documented only · MI missing.

Layers: L1 Brain and reasoning; L2 Knowledge and context; L3 Skills and capabilities; L4 Tools and integrations; L5 Instructions and workflows; L6 Memory, learning and improvement; L7 Evaluation, guardrails and execution.

## Count per layer (18 agents)

| Layer | VW | IU | PI | DO | MI |
|---|---|---|---|---|---|
| L1 Brain and reasoning | 0 | 0 | 7 | 11 | 0 |
| L2 Knowledge and context | 0 | 0 | 17 | 0 | 1 |
| L3 Skills and capabilities | 0 | 2 | 13 | 2 | 1 |
| L4 Tools and integrations | 2 | 1 | 13 | 0 | 2 |
| L5 Instructions and workflows | 0 | 0 | 6 | 12 | 0 |
| L6 Memory, learning and improvement | 0 | 0 | 16 | 0 | 2 |
| L7 Evaluation, guardrails and execution | 0 | 0 | 6 | 12 | 0 |

All 126 cells: verified working 2, implemented untested 3, partially implemented 78, documented only 37, missing 6.

The two verified-working cells are both tools: Dan's editing tools (proved on a real video today) and Olia's B2B sending (22 live runs). No agent has a verified-working reasoning design, skill set, workflow, memory or evaluation.
