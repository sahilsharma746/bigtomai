"use client";

import { useCallback, useEffect, useState } from "react";
import { Btn, Status } from "@/components/ui";
import {
  createConnection,
  errorText,
  getConnection,
  listConnections,
  listSyncs,
  reauthorizeConnection,
  useSession,
} from "@/lib/api";
import {
  CONNECTED_STATUSES,
  CONNECTION_POLL_MS,
  IMPORTING_STATUSES,
  SHEETS_STATUS_LABELS,
  SHEETS_SYNC_LABELS,
} from "./constants";
import { formatFinishedAt, toSyncFrequency } from "./helpers";
import SheetConfigForm from "./SheetConfigForm";

// Step 2 card: connect Google Sheets via Google OAuth, paste the sheet link, then show import progress.
export default function GoogleSheetsCard({ data, set, icon }) {
  const { token, ready } = useSession();
  const [connection, setConnection] = useState(null);
  const [nextAction, setNextAction] = useState(null);
  const [latestSync, setLatestSync] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [returnStatus, setReturnStatus] = useState(null);

  // Coming back from the OAuth redirect: read ?connector_key=google_sheets&status=…, then clean the URL.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get("status");
    if (params.get("connector_key") !== "google_sheets" || !status) return;
    window.history.replaceState(null, "", window.location.pathname);
    const frame = requestAnimationFrame(() => setReturnStatus(status));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Load the Google Sheets connection + latest sync, and mirror it into the onboarding draft.
  const refresh = useCallback(async () => {
    const found =
      (await listConnections()).find(
        (c) => c.connector_key === "google_sheets" && c.status !== "disconnected",
      ) ?? null;
    setConnection(found);
    if (!found) {
      setNextAction(null);
      setLatestSync(null);
      return;
    }
    const [details, syncs] = await Promise.all([getConnection(found.id), listSyncs(found.id)]);
    setNextAction(details.next_action);
    setLatestSync(syncs.sync_runs[0] ?? null);
    set((draft) => ({
      ...draft,
      sources: {
        ...draft.sources,
        sheets: {
          connected: CONNECTED_STATUSES.has(found.status),
          name: found.external_account_name ?? "",
          connectionId: found.id,
        },
      },
    }));
  }, [set]);

  async function connect() {
    setBusy(true);
    setError("");
    try {
      let action = nextAction;
      if (!connection) {
        action = (
          await createConnection({
            connector_key: "google_sheets",
            sync_frequency: toSyncFrequency(data.sync),
          })
        ).next_action;
      } else if (connection.status === "error") {
        action = (await reauthorizeConnection(connection.id)).next_action;
      }
      if (action?.type === "oauth_redirect" && action.authorize_url) {
        window.location.assign(action.authorize_url);
        return;
      }
      await refresh();
    } catch (err) {
      setError(errorText(err));
    }
    setBusy(false);
  }

  // Initial load once signed in.
  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    const timer = setTimeout(() => refresh().catch((err) => !cancelled && setError(errorText(err))), 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [token, refresh]);

  // Poll while the first import is running.
  useEffect(() => {
    if (!connection || !IMPORTING_STATUSES.has(connection.status)) return;
    const interval = setInterval(() => {
      refresh().catch(() => {});
    }, CONNECTION_POLL_MS);
    return () => clearInterval(interval);
  }, [connection, refresh]);

  const [statusLabel, statusTone] = connection
    ? (SHEETS_STATUS_LABELS[connection.status] ?? [connection.status, "neutral"])
    : ["", "neutral"];
  const needsConnect = !connection || connection.status === "pending_auth" || connection.status === "error";

  return (
    <div className="min-w-0 rounded-[22px] border border-rule bg-field p-4 sm:p-5">
      <div className="flex items-center gap-3">
        {icon}
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-bold">Google Sheets</p>
          <p className="text-[12.5px] text-ink-2">Customers, transactions, budgets — anything in rows</p>
        </div>
        {connection && <Status tone={statusTone}>{statusLabel}</Status>}
      </div>
      {returnStatus === "error" && (
        <p className="pop mt-3 rounded-[12px] bg-err-wash px-3 py-2 text-[13px] font-medium text-err">
          Google Sheets didn’t finish connecting. Try again.
        </p>
      )}
      {!ready ? (
        <div className="shimmer mt-4 h-1.5 rounded-full" />
      ) : !token ? (
        <p className="mt-4 text-[13.5px] text-ink-2">
          Finish the Company step first. Google Sheets connects to your BigTom account.
        </p>
      ) : needsConnect ? (
        <div className="mt-4">
          {connection?.status === "error" ? (
            <p className="text-[13.5px] text-err">
              {connection.error?.message ?? "The connection stopped working."}
              {" Reconnect to approve access again."}
            </p>
          ) : (
            <ul className="space-y-1.5 text-[13.5px] text-ink-2">
              <li className="flex gap-2">
                <span className="dot mt-[7px] shrink-0" />
                You sign in with Google. Read-only: BigTom never changes your sheet.
              </li>
              <li className="flex gap-2">
                <span className="dot mt-[7px] shrink-0" />
                Next you’ll paste the sheet’s link. BigTom works out the columns itself.
              </li>
              <li className="flex gap-2">
                <span className="dot mt-[7px] shrink-0" />
                It then syncs on your schedule. You can keep going while it imports.
              </li>
            </ul>
          )}
          <Btn type="button" kind="dark" className="mt-4 !py-2 text-[14px]" disabled={busy} onClick={connect}>
            {busy ? "Opening Google…" : connection ? "Reconnect Google Sheets" : "Connect Google Sheets"}
          </Btn>
        </div>
      ) : connection.status === "pending_config" && nextAction?.type === "provide_config" ? (
        // Signed in with Google; now ask for the sheet link.
        <SheetConfigForm connectionId={connection.id} schema={nextAction.schema} onDone={refresh} />
      ) : (
        <div className="mt-4">
          <p className="text-[13.5px]">
            <b>{connection.external_account_name ?? "Your Google Sheet"}</b>
          </p>
          {latestSync && (
            <p className="mt-1 text-[13px] text-ink-2">
              {SHEETS_SYNC_LABELS[latestSync.status]}
              {formatFinishedAt(latestSync.finished_at)}
            </p>
          )}
          {IMPORTING_STATUSES.has(connection.status) && (
            <>
              <div className="shimmer mt-3 h-1.5 rounded-full" />
              <p className="mt-2 text-[12.5px] text-faded">
                The first import can take a while. You can continue; it keeps running.
              </p>
            </>
          )}
        </div>
      )}
      {error && <p className="pop mt-3 text-[13px] font-medium text-err">{error}</p>}
    </div>
  );
}
