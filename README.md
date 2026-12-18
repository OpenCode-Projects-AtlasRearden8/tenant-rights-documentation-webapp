# Tenant Rights Documentation

**Local-first webapp for renters** to log repair requests, landlord communications, and notice deadlines. Generates a timeline PDF for hearings or mediation. Includes state-specific resource links (user adds). Works entirely offline — all data stored in your browser's localStorage. No account, no cloud, no tracking.

## Who This Is For

Low-to-moderate income renters in the US dealing with unresponsive landlords, especially those representing themselves in housing court or mediation.

## Features

- **Case information**: Save tenant name, unit address, landlord details, lease dates
- **State-specific resources**: Add links to your state's tenant rights statutes, legal aid, housing court forms
- **Timeline entries**: Log repair requests, landlord responses, notices sent/received, inspections, rent payments, and more — all with timestamps
- **Photo attachments**: Attach photos to entries (stored locally as base64, max 5MB)
- **Urgency flags**: Mark entries as urgent/high priority
- **PDF export**: Generate a court-ready timeline PDF with all entries, case info, and resources
- **Data export/import**: Backup and restore your data as JSON
- **Accessible**: Skip links, semantic HTML, ARIA labels, focus indicators, keyboard navigation

## Quick Start

Open `index.html` in any modern browser. No installation, no build step, no server required.

```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows (PowerShell)
Start-Process index.html

# Or just double-click index.html in your file explorer
```

## Usage Guide

### 1. Set up your case (optional but recommended)

Fill in the **Case Information** section at the top:
- Your name
- Unit address
- Landlord/property manager name and contact
- Lease start and end dates

Click **Save** on the form to persist this to localStorage.

### 2. Add state-specific resources

In the **State-Specific Resources** section:
1. Enter a label (e.g., "IL Retaliation Statute", "Chicago Legal Aid")
2. Paste the URL
3. Click **Add Resource**

These links appear in your PDF export for quick reference at hearings.

### 3. Log timeline entries

Click **Add Entry** and fill in:
- **Date & Time** (required)
- **Entry Type** (required): Repair Request, Landlord Response, Notice Sent, Notice Received, Inspection/Visit, Rent Payment, Other
- **Title** (required): Brief summary
- **Description**: Full details of what happened
- **Communication Method**: Text, Email, Phone, In Person, Certified Mail, Online Portal, Other
- **Deadline** (optional): e.g., 14-day repair-and-deduct notice expiration
- **Photo** (optional): Attach photos (max 5MB, stored as base64)
- **Urgent**: Mark high-priority items

Click **Save Entry**. Entries appear chronologically in the timeline.

### 4. Generate PDF for hearings/mediation

Click **Generate Timeline PDF** — a PDF downloads with:
- Case header (tenant, unit, landlord, lease dates)
- All timeline entries with dates, types, titles, methods, deadlines, descriptions, and photo indicators
- State resources with labels and URLs

Bring this PDF to your housing court hearing or mediation.

### 5. Back up your data

All data lives in your browser's localStorage. To back up:

1. Click **Export Data (JSON)** in the Actions section
2. Save the `tenant-documentation.json` file somewhere safe

To restore:
1. Click **Import Data (JSON)**
2. Select your backup file

### 6. Clear all data

Click **Clear All Data** in the Actions section. This permanently deletes all entries, case info, and resources stored locally. You'll be asked to confirm.

## Testing

```bash
npm test
```

Runs 8 unit tests covering storage operations, validation, and type mapping. All tests must pass.

## Disclaimer

> **Education only — not legal advice.** This tool helps you organize documentation. Consult a tenant attorney or legal aid organization for your specific situation.

## License

MIT License. **Copyright (c) 2026 Asdale Dynamics, LLC.**

See [LICENSE](LICENSE) for full text.

## Credits

Built by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and practical tools.

[dylanasdale.github.io](https://dylanasdale.github.io) · [The Massive AI Manual](https://dylanasdale.github.io)

---

*Part of the Asdale Dynamics toolkit: local-first, privacy-respecting, accessible utilities for everyday life administration.*