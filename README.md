# Designer Man

An independent design expert agent that grows from a living knowledge base.

**Idea:** every day we collect fresh knowledge about design → select the best practices → turn them into rules, patterns and checklists → build an agent from them that can critique, advise and design.

## How it works

```
sources ──► knowledge/inbox/  ──►  knowledge/principles/  ──►  agent/
 (daily)    raw daily notes        curated practices           system prompt,
            /daily-digest          /curate (weekly)            skills, evals
```

| Stage | What | Where | Command |
|---|---|---|---|
| 1. Collect | News, articles, research, releases | `knowledge/inbox/YYYY-MM-DD.md` | `/daily-digest` |
| 2. Curate | Scoring, deduplication, merging into principles | `knowledge/principles/*.md` | `/curate` |
| 3. Keep current | Outdated practices are marked `deprecated` | in the files themselves | `/curate` |
| 4. Agent | Prompt and skills are generated from the principles | `agent/` | — (phase 2) |

## Viewer

A portfolio-style browser for the knowledge base: search (`/`), filters by level and status, a link to every practice, light and dark themes.

```bash
python3 viewer/build.py   # rebuild after changes in knowledge/
open viewer/index.html    # open
```

The routine rebuilds the viewer automatically after every digest.

Public version (the knowledge base without reviews): **https://designer-man-rouge.vercel.app**. Updated manually:

```bash
./deploy.sh
```

## Structure

```
knowledge/
  inbox/        raw daily digests (nothing is deleted)
  principles/   curated base: one topic per file
  patterns/     specific UI patterns (forms, onboarding, tables…)
  sources/      list of sources and how much we trust them
viewer/         HTML viewer for the base (build.py → index.html)
agent/          the agent: prompt, skills, evals
templates/      entry templates
ROADMAP.md      work plan
```

## Quality rules

Every practice has a **level of evidence**:
- **A** — research / data (NN/g, Baymard, academic papers, A/B tests with numbers)
- **B** — industry consensus (WCAG, Material, HIG, several independent authoritative sources)
- **C** — expert opinion / trend (a single source, not confirmed yet)

Only A and B go into `principles/`. C stays in the inbox until it is confirmed.
