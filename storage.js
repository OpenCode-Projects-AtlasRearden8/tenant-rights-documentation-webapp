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

export function loadState() {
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

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Failed to save state", e);
  }
}

export function clearState() {
  localStorage.removeItem(STORAGE_KEY);
  return { case: { ...defaultState.case }, resources: [], entries: [] };
}