# Content pipeline

How questions get into the bank, and the quality bar they must meet.

Questions enter the bank by two paths and meet in one review step. Path A imports open-licensed
quiz sets; Path B writes questions from course materials. Both produce `draft` questions, which
become `reviewed` after review, and `uv run mlr check` runs at every step.

![Flow chart. src/content/sources.yaml lists the sources. Open-licensed quiz sets go through mlr import and curation; CE6146 course materials go through mlr extract and generation with Claude Code. Both give draft questions; a pull request review turns them into reviewed questions.](diagrams/content-pipeline.excalidraw.svg)

*Figure 1. The two paths into the bank (Path A: import, Path B: course materials). Source:
Excalidraw scene embedded in [`diagrams/content-pipeline.excalidraw.svg`](diagrams/content-pipeline.excalidraw.svg).*

## Path A — import an open-licensed quiz set

For sources with `usage: adapt` that already contain questions (v0.1: HF LLM Course,
Microsoft AI/ML for Beginners, MMLU-Redux).

1. **Pin** the upstream revision in `sources.yaml` (`pinned:` commit SHA / dataset revision).
2. **Importer** in `tools/mlrecall/importers/` turns upstream data into items with a stable
   `ref` and a default topic. Downloads are cached in `.cache/upstream/<source>/<pinned>/` (git-ignored).
3. **Curation** in `tools/curation/<source>.yaml` decides per item (see below).
4. **Merge**: `uv run mlr import <source> [--dry-run]` appends new items to topic files, allocates
   ids and sets `status: draft`. Re-running is idempotent (existing `source.ref`s are skipped).
5. `uv run mlr check`, review the diff, commit on a `content/...` branch.

### Curation

```yaml
exclude_prefixes:            # drop whole groups
  "chapter9/": tool-specific
items:
  "quiz-12/q2": {drop: inaccurate}         # reason code + optional comment
  "quiz-16/q2": {topic: metrics}            # re-topic
  "machine_learning/8":                     # fix upstream errors
    topic: ml-basics
    fix:
      correct: [2]                          # 0-based option indices
      explanation: ... [^1]
      references: [{source: mmlu-redux, locator: "row 8 — wrong_groundtruth"}]
```

Fix keys: `question`, `options` (`{index: new text}`, or a full list of options to replace
them), `why` (`{index: new feedback}`, `null` removes it), `correct`, `type`, `shuffle`,
`explanation`, `references` (appended to the importer's; with `references_replace: true` they
replace them), `answer` (merged into the short-answer key — e.g. the `blanks` of an
open upstream question turned into a gap-fill; `null` removes it when it becomes a choice
question), and the redrawn
figures `figure`, `explanation_figure` and `images` (`{index: {src, alt}}` for option pictures) —
see [figures.md](figures.md#redrawing-upstream-pictures). Unlisted items are kept with the default topic; items flagged upstream
(MMLU-Redux error labels, or `image` when the text relies on a picture) are dropped unless they get
a `fix` or `keep: true`.

`uv run mlr sync-curation` writes these fixes for you: after editing imported questions in the
bank (a review, a corrected key, a new explanation), it derives each changed item's `fix`,
`topic`, `difficulty` and `tags` from the raw upstream item and checks that a fresh import now
reproduces the bank; `--check` only reports the questions that differ.

Keep-lists: `default_drop: <reason>` drops every item not listed (so `"quiz-7/q1": {}` keeps one
item with its default topic), and a per-item decision overrides `exclude_prefixes`, which gives a
keep-list inside one group (e.g. `college_mathematics/`).

**Drop reasons:** `trivial` (obvious answer, joke distractors) · `lesson-specific` (needs the
lesson's code/dataset) · `tool-trivia` / `tool-specific` (library API trivia) · `inaccurate`
(wrong or misleading key) · `ambiguous` (several defensible answers, vague wording) ·
`off-scope` · `dated-trivia` (facts about specific papers/datasets) · `upstream-error` ·
`image-only` (the answer is only a picture) · `duplicate`.

v0.1 result: 533 upstream questions → 328 kept (HF 86/132, AI4B 92/145, ML4B 60/156,
MMLU-Redux 90/100). v0.3 adds 607 upstream → 178 kept (Deep RL 36/48, Agents 19/39,
DS4B 15/120, MMLU-Redux statistics 75/100 and college math 33/100), then 199 more → 129 kept
(Google MLCC 44/58, Google ML courses 22/41, numpy-100 63/100).

**Keep and fix.** Drop an upstream question only for a content reason — `off-scope`, `trivial`
(and not fixable by a small rewrite), `tool-specific`/`tool-trivia` for tools without a topic
here, `duplicate`, `dated-trivia` — and say which. `ambiguous`, `inaccurate`, `lesson-specific`
and flagged items are fixed with a `fix` instead (rewrite the stem, correct the key, replace a
distractor, convert the type); pictures are redrawn. Re-review on 2026-10-11 under this rule:
1139 upstream questions → 942 kept (HF 106/132, AI4B 141/145, ML4B 112/156, DS4B 70/120,
MMLU-Redux 251/300, Deep RL 43/48, Agents 26/39, Google MLCC 58/58, Google ML courses 38/41,
numpy-100 97/100).

## Path B — generate from course materials

For lecture slides, PDFs and notes (`ncu-intro-dl`, and `adapt` books such as d2l):

1. Keep the raw files **outside the repository** — locally next to it:

   ```text
   intro_dl/
   ├── materials/        # CE6146 lecture slides and exercises (never committed)
   └── ml-recall/        # this repository
   ```

2. **Extract** to Markdown with `uv run mlr extract ../materials/CE6146_Lecture_2.pdf` (files or
   folders of PDFs). It writes `.cache/extract/<file stem>.md` (git-ignored) with one
   `## Page N` section per page, so questions can cite "Lecture 2, slides 24–25". It uses
   pdfminer.six, the PDF backend of markitdown; convert PPTX/DOCX with `uvx markitdown <file>`,
   and render pages to PNG when a diagram matters (Claude can read images).

   **Answer keys marked by colour** (CE6146 exercises mark the correct option in red) are lost by
   plain-text extraction: `mlr extract --colors` wraps coloured text as `[red: …]` (also
   `orange`, `green`, `blue`, … — titles and bullets are often coloured too). Still verify every
   key — Exercise 2 Q1's key was wrong in the PDF.
3. **Generate** with Claude Code using [`prompts/generate-questions.md`](../prompts/generate-questions.md):
   one lecture/section per run, output appended to the right topic files as `draft`, with
   `source: {id: <source>, ref: lecture-05/slide-14}` and precise `references`.
4. **Validate** with `uv run mlr check` until clean.
5. **Review** (below), then PR.

Private materials (`usage: private`) are paraphrased into original questions — never copied
verbatim, never committed (neither the files nor their extracted text).

## Writing good questions

- **One idea per question.** The stem is answerable without looking at the options.
- **4 options** for new single/multiple questions; plausible distractors built from real
  misconceptions; similar length and grammar (the correct answer must not be the longest —
  `mlr check` reports the bias, aim < 40%).
- **No "all/none of the above"** in new questions; if unavoidable, set `shuffle: false`.
- **Mix per topic** (rough target): 40% concept · 30% calculation (shapes, parameter counts,
  gradients, complexity — prefer `short_answer` with `numeric`) · 20% code reading (PyTorch) ·
  10% true/false traps.
- **Explain why**, not just what: the explanation says why the key is right; `why` on options says
  why each distractor is wrong.
- **Cite** every factual claim in the explanation with `[^n]` and a precise locator. Prefer
  `adapt` sources (d2l, HF course, MLCC) and the course slides.
- **Exam style:** look at `reference` sources (CS189/CS230 exams) for the style of real exams,
  then write original questions.

## Review checklist (draft → reviewed)

- [ ] Key is correct (verify against the cited source, not memory).
- [ ] Stem is unambiguous; exactly the intended options are correct.
- [ ] Explanation present, cites `[^n]`, references resolve to the right section/page.
- [ ] `difficulty` set; tags meaningful.
- [ ] Math renders (balanced `$`, KaTeX-supported commands).
- [ ] No verbatim copying from `reference`/`private` sources.
- [ ] Then set `status: reviewed` and `reviewed_by: owner` (or `claude` when Claude did the
  review at the owner's request); for imported questions run `uv run mlr sync-curation`;
  `mlr check` passes.

## Copyright rules

| `usage` | What you may do |
| --- | --- |
| `adapt` | import/adapt with attribution; keep the upstream license notice (THIRD_PARTY_NOTICES.md) |
| `reference` | read and cite; write original questions (`source: original`) |
| `private` | paraphrase into original questions; never commit the material |
| `original` | written for this repo, CC BY-NC-ND 4.0 |

`mlr check` rejects questions whose `source` is a `reference`-only source.
