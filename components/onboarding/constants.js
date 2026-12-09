// Constants for the /onboarding flow.

// The wizard steps, in order. `optional` steps don't count toward the progress bar.
export const ONBOARDING_STEPS = [
  { id: "company", label: "Company" },
  { id: "data", label: "Connect data" },
  { id: "assistant", label: "Assistant" },
  { id: "team", label: "Team", optional: true },
  { id: "review", label: "Review" },
];

export const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

// ---- Connections (Google Sheets + QuickBooks cards) ----

// Connection statuses that count as "connected" for the onboarding draft.
export const CONNECTED_STATUSES = new Set(["provisioning", "initial_sync", "active"]);

// Connection statuses where the first import is still running (card polls the API).
export const IMPORTING_STATUSES = new Set(["provisioning", "initial_sync"]);

// How often a card re-checks a connection while it is importing.
export const CONNECTION_POLL_MS = 5e3;

// Connection status -> [badge label, Status tone]
export const QUICKBOOKS_STATUS_LABELS = {
  pending_auth: ["Waiting for approval", "warn"],
  provisioning: ["Setting up", "neutral"],
  initial_sync: ["Importing history", "neutral"],
  active: ["Connected", "ok"],
  error: ["Needs attention", "err"],
};

export const SHEETS_STATUS_LABELS = {
  pending_auth: ["Waiting for approval", "warn"],
  pending_config: ["Needs the sheet link", "warn"],
  provisioning: ["Setting up", "neutral"],
  initial_sync: ["Importing history", "neutral"],
  active: ["Connected", "ok"],
  error: ["Needs attention", "err"],
};

// Latest sync run status -> text under the connected account name
export const QUICKBOOKS_SYNC_LABELS = {
  queued: "Sync queued",
  syncing: "Reading records from QuickBooks",
  transforming: "Organising your data",
  succeeded: "Last sync finished",
  failed: "Last sync failed",
  cancelled: "Last sync cancelled",
};

export const SHEETS_SYNC_LABELS = {
  queued: "Sync queued",
  syncing: "Reading rows from the sheet",
  transforming: "Organising your data",
  succeeded: "Last sync finished",
  failed: "Last sync failed",
  cancelled: "Last sync cancelled",
};

// ---- Step 2 · Connect data ----

// [value saved in the draft, title, description]
export const SYNC_FREQUENCY_OPTIONS = [
  ["daily", "Daily", "Once a day, overnight. Yesterday’s numbers are ready when you open up."],
  [
    "twice",
    "Twice daily",
    "Overnight and again at midday, so afternoon questions use the morning’s numbers.",
  ],
];

// ---- Step 3 · Assistant ----

export const ASSISTANT_PERMISSIONS = [
  {
    key: "email",
    title: "Email suppliers and customers for you",
    body: "With the invoice or PO attached. BigTom always shows you the email and waits for you to say send.",
  },
  {
    key: "calls",
    title: "Call customers and suppliers",
    body: "From any row in an answer. BigTom rings your phone first, then connects you. Or call from the browser.",
  },
];

// ---- Live preview sidebar ----

export const PREVIEW_QUESTIONS = [
  "Who did we pay the most last year, and for what?",
  "Email Gulf Coast Fuel the PO for the short delivery",
];
