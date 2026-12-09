// Shared content and constants used across pages.

export const brand = { name: "BigTom", tagline: "Ask your business anything" };

// localStorage key for the onboarding draft (bump the version to reset everyone's saved draft)
export const ONBOARDING_KEY = "bigtom-onboarding-v6";

export const grades = [
  { id: "regular", label: "Regular 87", short: "87" },
  { id: "midgrade", label: "Midgrade 89", short: "89" },
  { id: "premium", label: "Premium 91–93", short: "93" },
  { id: "diesel", label: "Diesel (ULSD)", short: "DSL" },
  { id: "e85", label: "E85 flex fuel", short: "E85" },
];

export const businessTypes = [
  { id: "operator", label: "Station operator", hint: "You run the stores yourself" },
  { id: "dealer", label: "Branded dealer", hint: "You operate under a major brand's supply agreement" },
  { id: "jobber", label: "Jobber / distributor", hint: "You supply fuel to other stations, and may run some too" },
  { id: "chain", label: "Multi-state chain", hint: "50+ sites across several states" },
];

// "Fill with demo data" values for the onboarding company step
export const demoCompany = {
  legalName: "Lone Star Fuel Stops LLC",
  dba: "Lone Star Stops",
  businessType: "operator",
  hqState: "TX",
  siteCount: "6",
  contactName: "Maria Delgado",
  contactEmail: "maria@lonestarstops.example",
  contactPhone: "(281) 555-0142",
  password: "LoneStar2026",
  confirm: "LoneStar2026",
};

export const emptyOnboarding = () => ({
  company: {
    legalName: "",
    dba: "",
    businessType: "",
    hqState: "",
    siteCount: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    password: "",
    confirm: "",
  },
  passwordSet: false,
  sites: [],
  sources: {
    sheets: { connected: false, name: "" },
    quickbooks: { connected: false, company: "" },
    others: [],
  },
  historyBuilt: false,
  sync: "daily",
  assistant: { email: true, calls: true, phone: "", fromName: "", replyTo: "", saved: false },
  team: [],
  submitted: false,
});

export const otherTools = [
  "Zoho Books",
  "Xero",
  "Verifone Commander",
  "Gilbarco Passport",
  "Veeder-Root ATG",
  "PDI",
  "Petrosoft",
  "Excel files",
];

export const usStates = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY",
  "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND",
  "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
];
