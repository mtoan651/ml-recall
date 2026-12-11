# ml-recall

Active-recall quiz bank for AI/ML/DL: exam-style questions with LaTeX, cited explanations, timed
mock exams and spaced repetition. Free static site on GitHub Pages.

> **Status: v0.8.0 — 4230 questions, all reviewed, with CE6146 exam prep (every
> content slide of Lectures 1–9 and every item of Exercises 1–10 and four past final exams
> covered, course questions drawn more often in tests), spaced repetition, topic notes, search,
> offline use and a Vietnamese interface; live at <https://mtoan651.github.io/ml-recall/>.**
> Next: CE6146 autoencoders and GANs once the course publishes them ([roadmap](docs/roadmap.md)).

## What's inside

- **4230 questions** across 10 domains — 985 imported from open-licensed quiz sets, 1226 adapted
  from open-licensed exercises, courses, books and code (d2l, OpenIntro, Hands-On ML notebooks, Gutmann, Deep Learning Interviews,
  UBC, Neuromatch, Kaggle Learn, forall x, LLMs-from-scratch, Tensor Puzzles, …), 374 adapted
  from non-commercial course material (MIT OpenCourseWare, NPTEL), 1272 paraphrased from the
  CE6146 course exercises, lectures and past exams, 373 original. All are reviewed: 56 by the
  owner and 4174 by Claude at the owner's request (shown as "AI-checked").
- Four question types: `single`, `multiple` (select all), `true_false`, `short_answer`
  (auto-graded fill-in: a number, a word or phrase, or a gap-fill with several blanks).
- **Timed tests** for every topic and tag: up to 20 random questions, one minute each, scored and
  explained at the end. **Mixed tests** draw 10–50 questions from any topics, tags and difficulties.
- **CE6146 exam prep** (`/ce6146/`): every content slide of Lectures 1–9 and every in-class
  exercise (1–10) has questions (plus a "twin" per exercise question), and so does every item of
  the past final exams 112-1, 113-1, 114-1 and 115-1; practised per exam, lecture or exercise or
  as one test; tests draw these course questions 4× (or 16×) as often as others.
- **Review** brings questions back with spaced repetition (FSRS): each one returns just before
  you would forget it, sooner after a wrong answer.
- **My mistakes** collects every question you last answered wrong, to practice until it is right;
  **Progress** shows answered / correct per topic and your test scores over time (all stored in
  the browser; export it to a file and import it on another device).
- **Topic notes**: a cited cheat sheet for every topic (key ideas, formulas, pitfalls).
- **Search** every question by its words, with filters; each question has its own page.
- **Vietnamese interface** (EN | VI in the header): menus, buttons and messages in Vietnamese,
  topic titles in both languages, questions in English; plus an English–Vietnamese glossary.
- Installs as an app and **works offline** for every page you have opened.
- Every question records its **source**; reviewed explanations **cite** references (`[^1]`).
- Imports are reproducible: pinned upstream revisions + per-item curation with drop reasons.

| Domain | Topics | Questions | Reviewed |
| --- | ---: | ---: | ---: |
| Artificial Intelligence | 6 | 312 | 312 |
| Mathematics for ML | 5 | 501 | 501 |
| Machine Learning | 14 | 989 | 989 |
| Deep Learning | 10 | 1389 | 1389 |
| Computer Vision | 3 | 126 | 126 |
| Natural Language Processing | 5 | 222 | 222 |
| Generative Models | 3 | 121 | 121 |
| Large Language Models | 4 | 138 | 138 |
| Reinforcement Learning | 3 | 174 | 174 |
| Practical Tools | 4 | 258 | 258 |
| **Total** | | **4230** | **4230** |

Questions come from 56 external sources: importers for the Hugging Face LLM, Deep RL, AI Agents
and Audio courses, Microsoft AI, ML and Data Science for Beginners, Google's ML Crash Course and
ML courses, MMLU-Redux and 100 NumPy exercises; exercises adapted from *Dive into Deep Learning*,
Gutmann's pen-and-paper exercises, *Deep Learning Interviews*, MIT OpenCourseWare, NPTEL,
Neuromatch Academy, Kaggle Learn, UBC courses, LLMs-from-scratch, Tensor Puzzles and more; and the
CE6146 course exercises, lectures and past final exams. See [docs/sources.md](docs/sources.md)
for all 68 registered sources (66 external, including those used only as references or ruled
out) and their licenses.

## Quick start

Data tooling — requires [uv](https://docs.astral.sh/uv/):

```bash
uv sync
uv run mlr check                  # validate the bank + quality report
uv run mlr import all --dry-run   # re-run importers (idempotent)
uv run mlr stats --topics         # per-topic counts
```

Quiz website — requires Node 26 and [pnpm](https://pnpm.io/):

```bash
pnpm install
pnpm dev                          # http://localhost:4321/ml-recall/
pnpm build                        # static site in dist/
pnpm lint && pnpm test && pnpm check
```

See [docs/web-app.md](docs/web-app.md) for how the YAML becomes pages and how answers are graded.

A question looks like this (`src/content/quizzes/dl/cnn.yaml`):

```yaml
- id: cnn-009
  type: short_answer
  difficulty: medium
  question: A convolutional layer maps a $32 \times 32 \times 3$ input to 10 output channels
    using $5 \times 5$ kernels with bias. How many learnable parameters does the layer have?
  answer:
    numeric: 760
    model: $10 \times 3 \times 5 \times 5 + 10 = 760$
  explanation: The kernel tensor has shape $c_o \times c_i \times k_h \times k_w$ ... [^1]
  references:
    - source: d2l
      locator: Sec. 7.4 Multiple Input and Multiple Output Channels
      url: https://d2l.ai/chapter_convolutional-neural-networks/channels.html
  source: {id: original, ref: cnn-009}
  status: reviewed
  reviewed_by: owner
```

## Repository layout

```text
src/content/            question bank: taxonomy.yaml, sources.yaml, quizzes/<domain>/<topic>.yaml,
                        topic notes notes/<domain>/<topic>.md, glossary.yaml
src/pages, components/  Astro pages and the React quiz island
src/lib/                build-time data loading + Markdown, quiz logic (grading, shuffle, storage)
schema/                 JSON Schemas exported from the pydantic model (editor autocompletion)
tools/mlrecall/         `mlr` CLI: schema, validation, importers
tools/curation/         per-source curation decisions
prompts/                prompt templates for generating questions with Claude Code
docs/                   project handbook; docs/diagrams/ holds its Excalidraw diagrams (SVG)
.cache/                 git-ignored: upstream downloads, extracted course material
```

## Documentation

| Doc | Contents |
| --- | --- |
| [overview](docs/overview.md) | goals, lessons from the reference project, branding, decision log |
| [tech-stack](docs/tech-stack.md) | stack and rationale |
| [data-format](docs/data-format.md) | YAML schema, question types, citations, statuses, math |
| [web-app](docs/web-app.md) | the Astro site: data flow, rendering, grading rules, deploy |
| [content-pipeline](docs/content-pipeline.md) | importing, generating, curation, quality bar, review checklist |
| [sources](docs/sources.md) | the source registry: license, usage rules and import status for every source |
| [figures](docs/figures.md) | question figures (plots, diagrams) and the Excalidraw diagrams of these docs |
| [conventions](docs/conventions.md) | naming, ids, versioning, code style, release checklist |
| [git-workflow](docs/git-workflow.md) | branches, PRs, GitHub setup, CI |
| [roadmap](docs/roadmap.md) | v0.1 → v0.8, and what comes next |

## License

Code: © Toan M. Dinh, **all rights reserved**. It is not open source: no copying, modifying or
adapting it ([LICENSE](LICENSE)); versions up to v0.8.0 were MIT. Content: imported and adapted
questions keep their source's license (some non-commercial). Original questions, CE6146
questions and topic notes are under
[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/): share them unchanged,
with attribution, for non-commercial use only. See [LICENSE-CONTENT.md](LICENSE-CONTENT.md) and
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
