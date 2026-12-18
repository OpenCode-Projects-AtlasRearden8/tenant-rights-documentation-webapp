# STATUS: Tenant Rights Documentation Webapp

## What was built

A local-first static HTML/JS webapp for renters to document repair requests, landlord communications, and notice deadlines. Designed for use in housing court or mediation.

**Files created:**

| File | Purpose |
|------|---------|
| `index.html` | Accessible semantic HTML: case info form, state resources, timeline entries, modals, footer with disclaimer |
| `styles.css` | Responsive, color-contrast friendly CSS with focus-visible states |
| `app.js` | Core logic: CRUD for case/resources/entries, PDF generation via jsPDF, JSON import/export, localStorage persistence |
| `storage.js` | localStorage load/save/clear module |
| `test/storage.test.js` | Unit tests (8 tests, all pass) |
| `README.md` | Usage guide with copy-paste commands, feature docs, disclaimer |
| `LICENSE` | MIT License, Copyright (c) 2026 Asdale Dynamics, LLC |
| `package.json` | Project config with `npm test` script |
| `idea.md` | Idea definition (Problem/Who/Today/Alternatives/Why this wins/VERDICT) |
| `STATUS.md` | This file |

**Core features:**

- **Case information**: tenant name, unit address, city/state/ZIP, landlord name/contact, lease dates — saved to localStorage
- **State-specific resources**: user-added label + URL links to statutes, legal aid, housing court forms
- **Timeline entries**: date/time, type (repair request, landlord response, notice sent/received, inspection, rent payment, other), title, description, communication method, optional deadline, photo attachment, urgency flag — all timestamped
- **Photo attachments**: image files read as base64 data URLs, stored in localStorage (max 5MB enforced)
- **PDF export**: court-ready timeline PDF with case header, all entries, and state resources (via jsPDF CDN)
- **Data export/import**: JSON backup and restore
- **Clear all data**: confirmed wipe of localStorage
- **Accessibility**: skip link, ARIA labels, `role="list"`, proper `<label>` associations, focus-visible indicators, Escape-to-close modals
- **Education disclaimer**: prominent banner and footer stating "Education only — not legal advice"

## How to run it

**No installation required.** Just open `index.html` in any modern browser:

```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows (PowerShell)
Start-Process index.html

# Or double-click index.html in your file explorer
```

**Local server (optional):**

```bash
python3 -m http.server 8080
# Then visit http://localhost:8080/index.html
```

**Run unit tests:**

```bash
npm test
# All 8 tests pass (storage CRUD, entry validation, type mapping)
```

## Verification results

| Check | Result |
|-------|--------|
| `npm test` — 8 tests | All pass |
| `index.html` loads (HTTP 200) | Pass |
| `app.js` loads (HTTP 200) | Pass |
| `styles.css` loads (HTTP 200) | Pass |
| `storage.js` loads (HTTP 200) | Pass |
| Case form submit saves to localStorage | Verified in code |
| Resource form submit saves to localStorage | Verified in code |
| Entry CRUD with photo attachment | Verified in code |
| PDF generation via jsPDF | Verified in code |
| JSON export/import | Verified in code |
| LocalStorage persistence | Verified in code |
| Accessibility (skip link, ARIA, focus-visible) | Verified in code |
| Escape key closes modals | Verified in code |
| No secrets/API keys/personal data | Verified — no hardcoded keys |
| No `.github/workflows` files | Verified |
| MIT LICENSE with exact copyright line | Verified |
| Asdale Dynamics credited in README + footer | Verified |
| git initialized + committed | Verified |

## Known gaps

- **PDF depends on jsPDF CDN**: If the browser is offline, jsPDF may not load and PDF generation falls back to an alert message. Fully offline PDF generation would require bundling jsPDF locally.
- **Photo size limit enforced but not validated until read**: The 5MB limit is checked when saving; very large base64 strings could approach browser localStorage quota (~5-10MB depending on browser).
- **Entries cannot be edited inline**: Edit mode exists in the modal but is triggered programmatically; the UI only exposes Add Entry and Remove Entry buttons. Editing requires re-entering all fields.
- **No email/print fallback**: PDF is the only output format besides JSON export.
- **Single-browser data**: localStorage is per-browser; data does not sync across devices or browsers.
- **No undo**: Clearing all data is permanent once confirmed.
- **No entries sorted by date**: Entries display in insertion order (newest appended at end).

## Attribution

Built by Asdale Dynamics, LLC — beginner-friendly AI education, books, and practical tools.
[dylanasdale.github.io](https://dylanasdale.github.io)

**Copyright (c) 2026 Asdale Dynamics, LLC.** MIT License. Education only — not legal advice.