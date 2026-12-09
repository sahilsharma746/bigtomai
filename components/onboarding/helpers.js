// Validation and small helpers shared by the onboarding steps.

import { EMAIL_PATTERN } from "./constants";

// Errors for the Company step, keyed by field name. Password rules are skipped
// when already signed in, or when a password is set and both fields are empty.
export function validateCompany(data, signedIn = false) {
  const company = data.company;
  const errors = {};
  if (!company.legalName.trim()) errors.legalName = "Add the company’s legal name";
  if (!company.businessType) errors.businessType = "Pick the closest match";
  if (!company.contactName.trim()) errors.contactName = "Who should we talk to?";
  if (!EMAIL_PATTERN.test(company.contactEmail)) errors.contactEmail = "Add a valid email";
  if (!signedIn && (!data.passwordSet || company.password || company.confirm)) {
    const strongEnough =
      !(company.password.length < 8) && /\d/.test(company.password) && /[a-z]/i.test(company.password);
    if (!strongEnough) {
      errors.password = "At least 8 characters, with a letter and a number";
    } else if (company.confirm !== company.password) {
      errors.confirm = "The two passwords don’t match";
    }
  }
  return errors;
}

// Errors for the Assistant step, keyed by field name.
export function validateAssistant(data) {
  const errors = {};
  if (data.assistant.email) {
    if (!data.assistant.fromName.trim()) errors.fromName = "Who should emails come from?";
    if (!EMAIL_PATTERN.test(data.assistant.replyTo)) errors.replyTo = "Replies need somewhere to go";
  }
  if (data.assistant.calls && data.assistant.phone.replace(/\D/g, "").length !== 10) {
    errors.phone = "Add the 10-digit number BigTom should ring first";
  }
  return errors;
}

export function hasConnectedData(data) {
  return data.sources.quickbooks.connected || data.sources.sheets.connected;
}

// Whether a step shows as done (green tick in the stepper, counted in the progress bar).
export function isStepComplete(stepId, data, signedIn) {
  switch (stepId) {
    case "company":
      return signedIn && !Object.keys(validateCompany(data, true)).length;
    case "data":
      return hasConnectedData(data);
    case "assistant":
      return data.assistant.saved && !Object.keys(validateAssistant(data)).length;
    case "team":
      return data.team.length > 0;
    case "review":
      return data.submitted;
  }
  return false;
}

// The draft's sync choice in the API's sync_frequency format.
export function toSyncFrequency(sync) {
  return sync === "twice" ? "twice_daily" : "daily";
}

// " · Oct 1, 3:05 PM" after a sync run's status, or "" if it hasn't finished.
export function formatFinishedAt(finishedAt) {
  return finishedAt
    ? ` · ${new Date(finishedAt).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })}`
    : "";
}

// "+12815550142" -> "(281) 555-0142"
export function formatUsPhone(e164) {
  return e164?.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, "($1) $2-$3");
}
