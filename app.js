import { loadState, saveState } from "./storage.js";

const defaultState = {
  case: {
    tenantName: "",
    unitAddress: "",
    cityStateZip: "",
    landlordName: "",
    landlordContact: "",
    leaseStart: "",
    leaseEnd: "",
  },
  resources: [],
  entries: [],
};

const state = loadState();

const caseForm = document.getElementById("case-form");
const resourceList = document.getElementById("resource-list");
const resourceForm = document.getElementById("resource-form");
const entriesContainer = document.getElementById("entries-container");
const addEntryBtn = document.getElementById("add-entry-btn");
const generatePDFBtn = document.getElementById("generate-pdf-btn");
const exportJSONBtn = document.getElementById("export-json-btn");
const importJSONBtn = document.getElementById("import-json-btn");
const importFile = document.getElementById("import-file");
const clearAllBtn = document.getElementById("clear-all-btn");
const entryModal = document.getElementById("entry-modal");
const entryForm = document.getElementById("entry-form");
const caseHeading = document.getElementById("case-heading");
const entriesHeading = document.getElementById("entries-heading");
const actionsHeading = document.getElementById("actions-heading");

function renderCaseInfo() {
  const c = state.case;
  if (c.tenantName || c.unitAddress) {
    caseHeading.textContent = `Case: ${c.tenantName || ""} — ${c.unitAddress || ""}`.trim();
  } else {
    caseHeading.textContent = "Case Information";
  }
}

function renderResources() {
  resourceList.innerHTML = "";
  if (state.resources.length === 0) {
    resourceList.innerHTML = `<p class="placeholder">No state resources added. Click "Add Resource" to add links to your state's tenant rights statutes, legal aid, housing court forms, etc.</p>`;
    return;
  }
  state.resources.forEach((res, idx) => {
    const item = document.createElement("div");
    item.className = "resource-item";
    item.setAttribute("role", "listitem");
    item.innerHTML = `
      <span>
        <strong>${res.label}</strong><br>
        <a href="${res.url}" target="_blank" rel="noopener" class="hint">${res.url}</a>
      </span>
      <button type="button" class="remove-resource" aria-label="Remove resource ${idx}">✕</button>
    `;
    item.querySelector(".remove-resource").addEventListener("click", () => {
      state.resources.splice(idx, 1);
      saveState(state);
      renderResources();
    });
    resourceList.appendChild(item);
  });
}

function renderEntries() {
  entriesContainer.innerHTML = "";
  if (state.entries.length === 0) {
    entriesContainer.innerHTML = `<p class="placeholder no-entries">No timeline entries yet. Click "Add Entry" to log your first repair request or communication.</p>`;
    return;
  }
  state.entries.forEach((entry, idx) => {
    const el = document.createElement("div");
    el.className = "entry-preview";
    el.setAttribute("role", "listitem");
    const date = entry.date ? new Date(entry.date).toLocaleString() : "unknown date";
    const typeLabels = {
      repair_request: "Repair Request",
      landlord_response: "Landlord Response",
      notice_sent: "Notice Sent (written)",
      notice_received: "Notice Received",
      inspection: "Inspection/Visit",
      payment: "Rent Payment",
      other: "Other",
    };
    const typeLabel = typeLabels[entry.type] || entry.type;
    const urgentBadge = entry.urgent ? `<span style="background:#c44536;color:#fff;padding:2px 6px;border-radius:3px;font-size:0.65rem;">URGENT</span>` : "";
    el.innerHTML = `
      <div class="entry-meta">${date} ${urgentBadge}</div>
      <div class="entry-title">${entry.title || "Untitled entry"}</div>
      <div style="display:flex;gap:0.5rem;align-items:center;">
        <button type="button" class="remove-entry" aria-label="Remove entry ${idx}">✕</button>
      </div>
    `;
    el.querySelector(".remove-entry").addEventListener("click", () => {
      state.entries.splice(idx, 1);
      saveState(state);
      renderEntries();
      updateActionButtons();
    });
    entriesContainer.appendChild(el);
  });
}

function updateActionButtons() {
  const hasData = state.entries.length > 0 || Object.values(state.case).some(v => v).length > 0 || state.resources.length > 0;
  generatePDFBtn.disabled = !hasData;
}

function openEntryModal(entryIdx = null) {
  if (entryIdx !== null) {
    const entry = state.entries[entryIdx];
    document.getElementById("modal-title").textContent = "Edit Timeline Entry";
    document.getElementById("entry-date").value = entry.date || "";
    document.getElementById("entry-type").value = entry.type || "";
    document.getElementById("entry-title").value = entry.title || "";
    document.getElementById("entry-description").value = entry.description || "";
    document.getElementById("entry-method").value = entry.method || "";
    document.getElementById("entry-deadline").value = entry.deadline || "";
    document.getElementById("entry-photo").value = "";
    document.getElementById("entry-urgent").checked = !!entry.urgent;
  } else {
    document.getElementById("modal-title").textContent = "Add Timeline Entry";
    entryForm.reset();
  }
  if (entryModal.show) entryModal.show();
  else entryModal.showModal();
  entryModal.addEventListener("click", (e) => { if (e.target === entryModal) entryModal.close(); }, { once: true });
}

function saveEntry(entryIdx = null) {
  const date = document.getElementById("entry-date").value;
  const type = document.getElementById("entry-type").value;
  const title = document.getElementById("entry-title").value.trim();
  const description = document.getElementById("entry-description").value.trim();
  const method = document.getElementById("entry-method").value;
  const deadline = document.getElementById("entry-deadline").value;
  const photoFile = document.getElementById("entry-photo").files[0];
  const urgent = document.getElementById("entry-urgent").checked;

  if (!date || !type || !title) {
    showConfirm("Please fill in all required fields (Date, Type, Title).");
    return;
  }

  let newPhotoUrl = "";
  if (photoFile) {
    const reader = new FileReader();
    reader.onload = (e) => {
      newPhotoUrl = e.target.result;
      const entryData = {
        date,
        type,
        title,
        description,
        method,
        deadline,
        photoUrl: newPhotoUrl,
        urgent,
      };
      if (entryIdx !== null) {
        state.entries[entryIdx] = { ...state.entries[entryIdx], ...entryData };
      } else {
        state.entries.push(entryData);
      }
      saveState(state);
      renderEntries();
      renderCaseInfo();
      updateActionButtons();
      entryModal.close();
    };
    reader.readAsDataURL(photoFile);
  } else {
    const entryData = {
      date,
      type,
      title,
      description,
      method,
      deadline,
      photoUrl: "",
      urgent,
    };
    if (entryIdx !== null) {
      state.entries[entryIdx] = { ...state.entries[entryIdx], ...entryData };
    } else {
      state.entries.push(entryData);
    }
    saveState(state);
    renderEntries();
    renderCaseInfo();
    updateActionButtons();
    entryModal.close();
  }
}

function showConfirm(msg) {
  const confirmModal = document.getElementById("confirm-modal");
  document.getElementById("confirm-title").textContent = "Alert";
  document.getElementById("confirm-message").textContent = msg;
  confirmModal.showModal = () => {};
  confirmModal.show();
  setTimeout(() => confirmModal.close(), 3000);
}

addEntryBtn.addEventListener("click", () => openEntryModal());

entryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  saveEntry();
});

document.querySelectorAll(".modal-close").forEach(b => b.addEventListener("click", () => {
  if (entryModal.close) entryModal.close();
  else if (entryModal.show) entryModal.close();
}));

document.querySelectorAll(".confirm-cancel").forEach(b => b.addEventListener("click", () => {
  const m = document.getElementById("confirm-modal");
  if (m.close) m.close();
  else m.close();
}));

generatePDFBtn.addEventListener("click", () => {
  const { generatePDF } = window;
  if (generatePDF) {
    const element = document.body;
    generatePDF(element);
  }
});

exportJSONBtn.addEventListener("click", () => {
  const data = JSON.stringify(state, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "tenant-documentation.json";
  a.click();
  URL.revokeObjectURL(url);
});

importJSONBtn.addEventListener("click", () => {
  importFile.click();
});

importFile.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    try {
      const imported = JSON.parse(evt.target.result);
      if (imported.case) {
        state.case = { ...state.case, ...imported.case };
      }
      if (imported.resources) state.resources = imported.resources;
      if (imported.entries) state.entries = imported.entries;
      saveState(state);
      renderCaseInfo();
      renderResources();
      renderEntries();
      updateActionButtons();
      showConfirm("Data imported successfully.");
    } catch (err) {
      showConfirm("Invalid JSON file.");
      console.error(err);
    }
  };
  reader.readAsText(file);
});

clearAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to clear ALL data? This cannot be undone.")) {
    state = { case: { ...defaultState.case }, resources: [], entries: [] };
    saveState(state);
    renderCaseInfo();
    renderResources();
    renderEntries();
    updateActionButtons();
    showConfirm("All data cleared.");
  }
});

// Initialize
renderCaseInfo();
renderResources();
renderEntries();
updateActionButtons();

// PDF generation using jsPDF
window.generatePDF = function generatePDF(element) {
  const { jsPDF } = window;
  if (!jsPDF) {
    showConfirm("PDF generation unavailable — jsPDF not loaded.");
    return;
  }
  const doc = new jsPDF("p", "mm", "letter");
  let y = 20;

  const caseInfo = state.case;
  doc.setFontSize(16);
  doc.text("Tenant Rights Documentation — Timeline", 15, y);
  y += 10;
  doc.setFontSize(11);
  doc.text(`Tenant: ${caseInfo.tenantName || "Not provided"}`, 15, y);
  y += 5;
  doc.text(`Unit: ${caseInfo.unitAddress || "Not provided"}`, 15, y);
  y += 5;
  doc.text(`Landlord: ${caseInfo.landlordName || "Not provided"}`, 15, y);
  y += 5;
  doc.text(`Lease Period: ${caseInfo.leaseStart || "Not provided"} — ${caseInfo.leaseEnd || "Not provided"}`, 15, y);
  y += 15;

  doc.setFontSize(14);
  doc.text("Timeline Entries", 15, y);
  y += 10;

  doc.setFontSize(10);
  state.entries.forEach((entry, idx) => {
    const date = entry.date ? new Date(entry.date).toLocaleString() : "unknown";
    const typeMap = {
      repair_request: "Repair Request",
      landlord_response: "Landlord Response",
      notice_sent: "Notice Sent (written)",
      notice_received: "Notice Received",
      inspection: "Inspection/Visit",
      payment: "Rent Payment",
      other: "Other",
    };
    const typeLabel = typeMap[entry.type] || entry.type;
    const urgent = entry.urgent ? " [URGENT]" : "";
    const title = entry.title || "Untitled";
    const method = entry.method ? `Method: ${entry.method}` : "";
    const deadline = entry.deadline ? `Expires: ${new Date(entry.deadline).toLocaleString()}` : "";
    const photoNote = entry.photoUrl ? " (photo attached)" : "";

    doc.text(`${idx + 1}. ${date} — ${typeLabel}${urgent} — ${title}`, 15, y);
    y += 6;
    if (method) { doc.text(`   ${method}`, 20, y); y += 5; }
    if (deadline) { doc.text(`   ${deadline}`, 20, y); y += 5; }
    if (photoNote) { doc.text(`   ${photoNote}`, 20, y); y += 5; }
    if (entry.description) {
      doc.text(`   ${entry.description.replace(/\n/g, " ")}`, 20, y);
      y += 6;
    }
    y += 4;
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
  });

  const resources = state.resources;
  if (resources.length > 0) {
    y += 4;
    doc.setFontSize(14);
    doc.text("State Resources", 15, y);
    y += 8;
    doc.setFontSize(10);
    resources.forEach((res, idx) => {
      doc.text(`${idx + 1}. ${res.label}`, 15, y);
      y += 5;
      doc.text(`   ${res.url}`, 20, y);
      y += 7;
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });
  }

  doc.save(`tenant-timeline-${new Date().toISOString().slice(0,10)}.pdf`);
};

// Show confirm on overlay click
document.querySelectorAll(".modal-close").forEach(b => b.addEventListener("click", () => {
  if (entryModal.close) entryModal.close();
  else if (entryModal.show) entryModal.close();
}));

document.querySelectorAll(".confirm-cancel").forEach(b => b.addEventListener("click", () => {
  const m = document.getElementById("confirm-modal");
  if (m.close) m.close();
  else m.close();
}));

// Keyboard accessibility: Escape closes modals
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (entryModal.open || entryModal.hasAttribute("open")) entryModal.close();
    if (confirmModal.open || confirmModal.hasAttribute("open")) confirmModal.close();
  }
});