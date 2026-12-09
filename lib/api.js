"use client";

// Client for the BigTom API (same-origin /v1/... endpoints).
// Holds a short-lived access token in memory and refreshes it via the
// refresh cookie when it is about to expire or a request returns 401.

import { useSyncExternalStore } from "react";
import { BIGTOM_APP_URL } from "@/lib/config";

export { BIGTOM_APP_URL };

let session = { token: null, expiresAt: 0, ready: false };
const listeners = new Set();
const serverSession = { token: null, expiresAt: 0, ready: false };
let refreshing = null;

function setSession(token, expiresIn = 0) {
  session = { token, expiresAt: token ? Date.now() + 1000 * expiresIn : 0, ready: true };
  listeners.forEach((fn) => fn());
}

export function refreshSession() {
  return (refreshing ??= fetch("/v1/auth/refresh", { method: "POST", credentials: "same-origin" })
    .then(async (res) => {
      if (!res.ok) {
        setSession(null);
        return false;
      }
      const { access_token, expires_in } = await res.json();
      setSession(access_token, expires_in);
      return true;
    })
    .catch(() => {
      setSession(null);
      return false;
    })
    .finally(() => {
      refreshing = null;
    }));
}

export class ApiError extends Error {
  status;
  code;
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function toApiError(res) {
  const body = await res.json().catch(() => null);
  const fieldErrors = body?.errors
    ?.map((e) => `${e.loc.filter((part) => part !== "body").join(".")}: ${e.msg}`)
    .join("; ");
  return new ApiError(
    res.status,
    body?.code ?? "http_error",
    fieldErrors || body?.detail || body?.title || `Request failed (${res.status})`,
  );
}

async function send(path, method, body) {
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (session.token) headers.Authorization = `Bearer ${session.token}`;
  return fetch(path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    credentials: "same-origin",
  });
}

export async function api(path, method = "GET", body) {
  if (session.token && Date.now() > session.expiresAt - 60_000) await refreshSession();
  let res = await send(path, method, body);
  if (res.status === 401 && session.token && (await refreshSession())) res = await send(path, method, body);
  if (!res.ok) throw await toApiError(res);
  if (res.status === 204) return;
  const text = await res.text();
  return text ? JSON.parse(text) : undefined;
}

async function authenticate(path, body) {
  const res = await send(path, "POST", body);
  if (!res.ok) throw await toApiError(res);
  const data = await res.json();
  setSession(data.access_token, data.expires_in);
  return data;
}

// Link into app.bigtom.ai, handing over the current session in the URL hash.
export function appLink(path) {
  const url = `${BIGTOM_APP_URL}${path}`;
  const secondsLeft = Math.floor((session.expiresAt - Date.now()) / 1000);
  if (!session.token || secondsLeft < 30) return url;
  return `${url}#${new URLSearchParams({ access_token: session.token, expires_in: String(secondsLeft) })}`;
}

export const errorText = (err) => (err instanceof Error ? err.message : "Something went wrong. Try again.");

// Formats a US phone number as E.164 (+1XXXXXXXXXX), or null if it isn't 10 digits.
export function toE164(phone) {
  const digits = phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return digits.length === 10 ? `+1${digits}` : null;
}

export const signup = (body) => authenticate("/v1/auth/signup", body);
export const login = (body) => authenticate("/v1/auth/login", body);
export const getMe = () => api("/v1/me");
export const updateMe = (body) => api("/v1/me", "PATCH", body);
export const updateOrg = (body) => api("/v1/org", "PATCH", body);
export const inviteTeammate = (email) => api("/v1/org/invites", "POST", { email });
export const listConnections = () => api("/v1/connections");
export const createConnection = (body) => api("/v1/connections", "POST", { ...body, return_to: window.location.href });
export const getConnection = (id) =>
  api(`/v1/connections/${id}?return_to=${encodeURIComponent(window.location.href)}`);
export const updateConnection = (id, body) => api(`/v1/connections/${id}`, "PATCH", body);
export const reauthorizeConnection = (id) =>
  api(`/v1/connections/${id}/reauthorize`, "POST", { return_to: window.location.href });
export const submitConnectionConfig = (id, body) => api(`/v1/connections/${id}/config`, "PUT", body);
export const listSyncs = (id) => api(`/v1/connections/${id}/syncs`);

export function useSession() {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => session,
    () => serverSession,
  );
}
