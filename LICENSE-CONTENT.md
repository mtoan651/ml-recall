# Content license

This applies to the question bank and the topic notes under `src/content/` (questions,
explanations, figures, notes). The source code is not open source: all rights reserved, see
[LICENSE](LICENSE).

Every question records its origin in `source.id`. That id points to an entry in
[`src/content/sources.yaml`](src/content/sources.yaml), which gives that source's license.

- **The owner's content** — © 2026 Toan M. Dinh, licensed under [Creative Commons
  Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND
  4.0)](https://creativecommons.org/licenses/by-nc-nd/4.0/). You may share it unchanged, with
  attribution, for non-commercial purposes only. You may not share modified or adapted versions.
  The owner's content is:
  - original questions (`source.id: original`);
  - questions written from the CE6146 course (`source.id: ncu-intro-dl`). These are the
    owner's paraphrases. The course's own slides, exercises and exams are © their authors
    and are not published here; the "proprietary" label shown under these questions refers
    to that course material;
  - the topic notes (`src/content/notes/`).
- **Imported or adapted questions** — remain under the license of their source (MIT,
  Apache-2.0, BSD, CC BY 4.0, CC BY-SA 3.0 or 4.0, or CC BY-NC-SA 4.0). Attributions and
  required notices are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The
  English–Vietnamese glossary (`src/content/glossary.yaml`) comes from d2l-vi and stays under
  CC BY-SA 4.0.
- **NonCommercial questions** — questions whose source is licensed CC BY-NC-SA (e.g. MIT
  OpenCourseWare) may only be reused for non-commercial purposes, and adaptations must keep that
  licence. This repository and its site are a non-commercial study and research project.

Imported questions were converted to this repository's format and may have been edited
(answer-key corrections, typo fixes, re-topicing, added explanations); see `tools/curation/` for
the recorded changes.

Up to and including v0.8.0, original questions were published under CC BY-SA 4.0. Copies of
those versions remain under that license: CC licenses cannot be revoked.
