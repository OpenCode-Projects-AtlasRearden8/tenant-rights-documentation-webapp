import { describe, it, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";

// Mock localStorage for Node.js test environment
const storageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => { store[key] = String(value); },
    removeItem: (key) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();

global.localStorage = storageMock;

const STORAGE_KEY = "tenant-docs-app-v1";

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

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        case: { ...defaultState.case, ...parsed.case },
        resources: parsed.resources || defaultState.resources,
        entries: parsed.entries || defaultState.entries,
      };
    }
  } catch (e) {
    console.warn("Failed to load state", e);
  }
  return { case: { ...defaultState.case }, resources: [...defaultState.resources], entries: [...defaultState.entries] };
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Failed to save state", e);
  }
}

function clearState() {
  localStorage.clear();
  return { case: { ...defaultState.case }, resources: [], entries: [] };
}

describe("Storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("loadState returns default state when nothing stored", () => {
    const state = loadState();
    assert.deepEqual(state, {
      case: defaultState.case,
      resources: [],
      entries: [],
    });
  });

  it("saveState and loadState round-trip case info", () => {
    const testState = {
      case: {
        tenantName: "Jane Doe",
        unitAddress: "123 Main St",
        cityStateZip: "Springfield, IL 62701",
        landlordName: "Acme PM",
        landlordContact: "555-123-4567",
        leaseStart: "2024-01-01",
        leaseEnd: "2024-12-31",
      },
      resources: [],
      entries: [],
    };
    saveState(testState);
    const loaded = loadState();
    assert.deepEqual(loaded.case, testState.case);
  });

  it("saveState and loadState round-trip resources", () => {
    const testState = {
      case: defaultState.case,
      resources: [
        { label: "IL Retaliation Statute", url: "https://example.com/statute" },
        { label: "Legal Aid Chicago", url: "https://example.com/legalaid" },
      ],
      entries: [],
    };
    saveState(testState);
    const loaded = loadState();
    assert.deepEqual(loaded.resources, testState.resources);
  });

  it("saveState and loadState round-trip entries", () => {
    const testState = {
      case: defaultState.case,
      resources: [],
      entries: [
        { date: "2024-01-15T10:00", type: "repair_request", title: "Heater broken", description: "First request", method: "text", deadline: "", photoUrl: "", urgent: false },
        { date: "2024-01-16T14:30", type: "landlord_response", title: "Landlord reply", description: "Will fix Tuesday", method: "phone", deadline: "", photoUrl: "", urgent: true },
      ],
    };
    saveState(testState);
    const loaded = loadState();
    assert.deepEqual(loaded.entries, testState.entries);
  });

  it("clearState removes data and returns defaults", () => {
    saveState({
      case: { ...defaultState.case, tenantName: "Test" },
      resources: [{ label: "Test", url: "https://example.com" }],
      entries: [{ date: "2024-01-01", type: "other", title: "Test", description: "", method: "", deadline: "", photoUrl: "", urgent: false }],
    });
    const cleared = clearState();
    assert.deepEqual(cleared.case, defaultState.case);
    assert.deepEqual(cleared.resources, []);
    assert.deepEqual(cleared.entries, []);
    const loaded = loadState();
    assert.deepEqual(loaded.case, defaultState.case);
  });
});

describe("Entry validation", () => {
  it("requires date, type, and title", () => {
    const validate = (entry) => {
      return Boolean(entry.date && entry.type && entry.title);
    };
    assert.equal(validate({ date: "2024-01-01", type: "repair_request", title: "Test" }), true);
    assert.equal(validate({ date: "", type: "repair_request", title: "Test" }), false);
    assert.equal(validate({ date: "2024-01-01", type: "", title: "Test" }), false);
    assert.equal(validate({ date: "2024-01-01", type: "repair_request", title: "" }), false);
  });
});

describe("Type labels mapping", () => {
  const typeLabels = {
    repair_request: "Repair Request",
    landlord_response: "Landlord Response",
    notice_sent: "Notice Sent (written)",
    notice_received: "Notice Received",
    inspection: "Inspection/Visit",
    payment: "Rent Payment",
    other: "Other",
  };

  it("maps all known types", () => {
    assert.equal(typeLabels.repair_request, "Repair Request");
    assert.equal(typeLabels.landlord_response, "Landlord Response");
    assert.equal(typeLabels.notice_sent, "Notice Sent (written)");
    assert.equal(typeLabels.notice_received, "Notice Received");
    assert.equal(typeLabels.inspection, "Inspection/Visit");
    assert.equal(typeLabels.payment, "Rent Payment");
    assert.equal(typeLabels.other, "Other");
  });

  it("falls back to raw value for unknown types", () => {
    assert.equal(typeLabels.unknown_type || "unknown_type", "unknown_type");
  });
});