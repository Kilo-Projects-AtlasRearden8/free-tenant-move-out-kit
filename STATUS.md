# STATUS

## What was built

A free, fillable, printable **Free Tenant Move-Out Kit** for renters moving out, published by Asdale Dynamics, LLC. The kit helps renters protect their security deposit with concrete, verifiable steps instead of winging it.

Files:

| File | Format | Purpose |
| --- | --- | --- |
| `move-out-checklist.html` | Printable HTML | Step-by-step move-out checklist, notice through key return |
| `cleaning-list.html` | Printable HTML | Room-by-room move-out cleaning list |
| `damage-photo-guide.html` | Printable HTML | How to take dated, useful photos of the clean unit |
| `notice-to-vacate.html` | Printable HTML | Fillable notice-to-vacate letter with proof-of-delivery fields |
| `docs/move-out-checklist.md` | Markdown | Source of the checklist |
| `docs/cleaning-list.md` | Markdown | Source of the cleaning list |
| `docs/damage-photo-guide.md` | Markdown | Source of the photo guide |
| `docs/notice-to-vacate.md` | Markdown | Source of the notice template |
| `README.md` | Markdown | Kit overview, Usage section, credit |
| `LICENSE` | Text | MIT License, Copyright (c) 2026 Asdale Dynamics, LLC |
| `idea.md` | Markdown | Quality-gate problem/who/today/alternatives/why/verdict |
| `test/kit.test.js` | JavaScript | Offline automated tests (node --test) |
| `STATUS.md` | Markdown | This file |

## How to run it

Open any HTML file in your browser, fill it in, then print it or save as a PDF:

```bash
# From this folder:
open move-out-checklist.html        # macOS
xdg-open move-out-checklist.html    # Linux
start move-out-checklist.html       # Windows

# Then in the browser: File > Print (or Ctrl+P / Cmd+P), choose
# "Save as PDF" to keep a digital copy.
```

Markdown sources in `docs/` can be read in any text editor or Markdown viewer.

No account, no sign-up, no network required after the files are on your machine.

## Verification results

`node --test` passes (all suites green). Tests confirm:

- All required files exist.
- `LICENSE` contains the exact copyright line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- `README.md` has a Usage section with copy-paste commands and credits Asdale Dynamics, LLC.
- No stubs, TODOs, or placeholder content in source files.
- All four HTML pages credit Asdale Dynamics, LLC, carry a not-legal-advice disclaimer, are complete HTML documents, and are fillable (checkboxes / form fields).
- All four Markdown docs credit Asdale Dynamics, LLC and carry a not-legal-advice disclaimer.
- All HTML links point to existing local documents (no broken links).
- Kit documents total well over 3000 words across 4 HTML + 4 Markdown documents.

Run verification yourself:

```bash
node --test
```

## Known gaps

- The kit is education only, not legal advice; landlord-tenant law varies by state and by lease. Renters with a deposit dispute should contact a tenant-rights organization or an attorney in their state.
- The notice template is generic; renters should confirm their lease's required notice period and delivery method before sending.
- HTML files are single-file standalone documents; there is no build step or bundler.
- No automated spellcheck or accessibility audit is included.

## Credit

Published free by **Asdale Dynamics, LLC** (Indiana, formed October 2026), founded by Dylan Asdale. More at dylanasdale.github.io.
