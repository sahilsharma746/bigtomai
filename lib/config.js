// Plain (non-client) module so both server and client components can use it.
export const BIGTOM_APP_URL = (process.env.NEXT_PUBLIC_BIGTOM_APP_URL || "https://app.bigtom.ai").replace(/\/$/, "");
