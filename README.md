# Tenant Rights Documentation

Local-first webapp for renters to log repair requests, landlord communications, and notice deadlines. Generates a timeline PDF for hearings or mediation. Includes state-specific resource links (user adds). Works entirely offline — all data stored in your browser's localStorage. No account, no cloud, no tracking.

## Who This Is For

Low-to-moderate income renters in the US dealing with unresponsive landlords, especially those representing themselves in housing court or mediation.

## Features

- **Case information**: Save tenant name, unit address, landlord details, lease dates
- **State-specific resources**: Add links to your state's tenant rights statutes, legal aid, housing court forms
- **Timeline entries**: Log repair requests, landlord responses, notices sent/received, inspections, rent payments, and more — all with timestamps
- **Photo attachments**: Attach photos to entries (stored locally as base64)
- **Urgency flags**: Mark entries as urgent/high priority
- **PDF export**: Generate a court-ready timeline PDF with all entries, case info, and resources
- **Data export/import**: Backup and restore your data as JSON
- **Accessible**: Skip links, semantic HTML, ARIA labels, focus indicators, keyboard navigation

## Usage

Open `index.html` in your browser. No installation required.

```bash
# Open the app in your default browser (macOS)
open index.html

# Open the app in your default browser (Linux)
xdg-open index.html

# Or just double-click index.html in your file explorer
```

### Logging an entry

1. Open `index.html`
2. Fill in **Case Information** (optional but recommended)
3. Click **Add Entry**
4. Select the date/time, entry type (Repair Request, Landlord Response, Notice Sent, etc.), and enter a title
5. Add description, communication method, optional deadline, photo, or mark as urgent
6. Click **Save Entry**

### Generating a PDF for hearings

1. After logging entries, click **Generate Timeline PDF**
2. A PDF downloads with your case info, all timeline entries, and state resources
3. Bring it to your housing court hearing or mediation

### Backing up your data

All data is stored in your browser's localStorage only. To back up:

```bash
# Click "Export Data (JSON)" in the app, or open:
# index.html → Actions → Export Data (JSON)
```

Save the JSON file somewhere safe. You can import it back later using **Import Data (JSON)**.

### Running tests

```bash
npm test
```

### Clearing all data

Click **Clear All Data** in the Actions section. This permanently deletes all entries, case info, and resources stored locally.

## Disclaimer

Education only — not legal advice. Consult a tenant attorney or legal aid organization for your specific situation.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

## Credits

Built by Asdale Dynamics, LLC — beginner-friendly AI education, books, and practical tools.
dylanasdale.github.io