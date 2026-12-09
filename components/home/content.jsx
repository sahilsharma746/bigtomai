// All copy and demo data for the home page. Edit text here; the components only handle layout.
// (This is .jsx because the hero chat answers contain <b> tags.)

// ---------------------------------------------------------------------------
// Header & footer
// ---------------------------------------------------------------------------

export const headerNavLinks = [
  { href: "#security", label: "Security" },
  { href: "#faq", label: "FAQ" },
];

// ---------------------------------------------------------------------------
// Assistant intro (top of the page)
// ---------------------------------------------------------------------------

// Typed out in the speech bubble and read aloud by "Hear me", one line after the other.
export const introLines = [
  "Hi, I'm your AI-enabled business assistant. Just connect your data and ask any question about your business, and beyond. I can answer them.",
  "I can export to PDF or Excel, email with the file attached, call or text.",
];

// Recorded voice for "Hear me" (both lines in one file, in public/). Made with Kokoro (Apache-2.0), voice "Puck".
export const introAudio = "/avatar/intro.mp3";

// "Check a Demo" popup: one entry per line of business (LOB).
// `url` is the demo-login link for that LOB's assistant. It must sign the visitor in by itself
// (e.g. a one-time demo token handled by app.bigtom.ai): never put a username or password here.
// TODO: replace these placeholders with the client's real LOBs and demo links.
export const demoLines = [
  { id: "gas-stations", label: "Gas stations & convenience stores", hint: "Fuel, store sales, suppliers, AR", url: null },
  { id: "hotels", label: "Hotels & motels", hint: "Occupancy, room revenue, guest payments", url: null },
  { id: "construction", label: "Construction", hint: "Projects, job costing, subcontractors", url: null },
  { id: "wholesale", label: "Wholesale distribution", hint: "Orders, inventory, shipments", url: null },
];

// "Schedule a Call" opens this Calendly page in a new tab.
// TODO: replace with the client's real Calendly link.
export const scheduleCallUrl = "https://calendly.com/";

// ---------------------------------------------------------------------------
// Demo AR data (shared by the hero chat and the "Answer blocks" demo)
// ---------------------------------------------------------------------------

// cur = current, d30 = 31–60 days, d60 = 61–90 days, d90 = 90+ days
export const arCustomers = [
  {
    name: "Bayou Freight Lines",
    phone: "(713) 555-0181",
    email: "ap@bayoufreight.example",
    cur: 12400,
    d30: 8950,
    d60: 6120,
    d90: 0,
  },
  {
    name: "Gulf Coast Paving",
    phone: "(281) 555-0147",
    email: "billing@gcpaving.example",
    cur: 9800,
    d30: 0,
    d60: 0,
    d90: 14250,
  },
  {
    name: "Harris County ISD Transport",
    phone: "(832) 555-0119",
    email: "transport-ap@hcisd.example",
    cur: 18600,
    d30: 4300,
    d60: 0,
    d90: 0,
  },
  {
    name: "Spring Valley Landscaping",
    phone: "(346) 555-0162",
    email: "office@svlandscape.example",
    cur: 3150,
    d30: 2880,
    d60: 1940,
    d90: 0,
  },
];

// Sum one aging column ("cur" | "d30" | "d60" | "d90") across all customers.
export const sumAgingColumn = (field) => arCustomers.reduce((total, customer) => total + customer[field], 0);

export const openArTotal = arCustomers.reduce(
  (total, customer) => total + (customer.cur + customer.d30 + customer.d60 + customer.d90),
  0,
);

export const overSixtyDaysTotal = sumAgingColumn("d60") + sumAgingColumn("d90");

export const formatDollars = (amount) => "$" + amount.toLocaleString("en-US");

// Bar colours for the "By age" chart (Current, 31–60, 61–90, 90+).
export const agingBarColors = ["var(--yellow)", "var(--panel)", "#d99a00", "#1f8a5b", "var(--slate)"];

// ---------------------------------------------------------------------------
// Hero chat demo (auto-cycles through these)
// ---------------------------------------------------------------------------

export const chatExamples = [
  {
    question: "Who owes us the most right now?",
    answer: (
      <>
        {"Bayou Freight Lines owes "}
        <b>$27,470</b>
        {", and "}
        <b>$6,120</b>
        {" of it is 61–90 days old. Your top three fleet accounts hold 90% of open AR."}
      </>
    ),
    bars: [
      ["Bayou Freight", 27470],
      ["Gulf Coast Paving", 24050],
      ["Harris Co. ISD", 22900],
    ],
    source: "QuickBooks · AR open items",
    followUps: ["Email Bayou the statement", "Show 90+ days only"],
  },
  {
    question: "What did we spend on fuel loads in September?",
    answer: (
      <>
        <b>$1,472,180</b>
        {" across three suppliers. Gulf Coast Fuel Supply was 62% of it."}
      </>
    ),
    bars: [
      ["Gulf Coast Fuel", 912400],
      ["Valero Wholesale", 388150],
      ["Motiva", 171630],
    ],
    source: "QuickBooks · bills · 1–30 Sep",
    followUps: ["Compare with August", "Export to Excel"],
  },
  {
    question: "Will we cover Friday’s fuel drafts?",
    answer: (
      <>
        {"Yes, with "}
        <b>$38,200</b>
        {" to spare: "}
        <b>$214,600</b>
        {" in the bank today, "}
        <b>$96,300</b>
        {" expected in, "}
        <b>$272,700</b>
        {" in drafts due by Friday."}
      </>
    ),
    bars: [
      ["In the bank", 214600],
      ["Coming in", 96300],
      ["Drafts due", 272700],
    ],
    source: "QuickBooks · balances, open AR and AP",
    followUps: ["Which drafts are largest?", "Forecast next week"],
  },
];

// Static "Earlier" items in the chat sidebar.
export const earlierChats = ["Margin by store, Q3", "Unpaid bills over $5k"];

// "At a glance" cards in the chat's right-hand sidebar.
export const glanceCards = [
  { label: "Open AR", value: formatDollars(openArTotal), note: `${formatDollars(overSixtyDaysTotal)} over 60 days` },
  { label: "Cash today", value: "$214,600", note: "$38,200 left after Friday" },
  { label: "Sept fuel bills", value: "$1.47M", note: "3 suppliers" },
];

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

// Floating badges around the chat demo (xl screens only).
export const heroBadges = [
  { label: "Every number from SQL", position: "left-[48px] top-[-20px]", delay: "0s" },
  { label: "Data as of 6:00 am", position: "right-[56px] top-[-20px]", delay: "1.2s" },
  { label: "Row-level security", position: "right-[300px] bottom-[-20px]", delay: "2.4s" },
];

export const worksWith = [
  "QuickBooks Online",
  "Google Sheets",
  "Excel & CSV",
  "Xero (on request)",
  "Zoho Books (on request)",
];

// ---------------------------------------------------------------------------
// Stats row (the first card is the dark one)
// ---------------------------------------------------------------------------

export const stats = [
  { value: "0", label: "invented numbers", note: "Every figure is a SQL result" },
  { value: "1", label: "warehouse per company", note: "Isolated, row-level secured" },
  { value: "10 yrs", label: "of history on day one", note: "Synced from QuickBooks" },
  { value: "2", label: "ways to act", note: "Email with attachments, or call" },
];

// ---------------------------------------------------------------------------
// How onboarding works (the last step is the dark one)
// ---------------------------------------------------------------------------

export const onboardingSteps = [
  {
    title: "Create your workspace",
    body: "Sign up with email or Google. Set your company name, timezone and currency.",
  },
  {
    title: "Connect QuickBooks",
    body: "Authorize read-only access. BigTom pulls your full history in the background.",
  },
  {
    title: "Map anything else",
    body: "Import Google Sheets or files. We match the columns and check every row.",
  },
  {
    title: "Ask, then act",
    body: "Plain-English answers with charts and tables. Export, email or call from any answer.",
  },
];

// ---------------------------------------------------------------------------
// Answer blocks demo
// ---------------------------------------------------------------------------

export const answerBlockFollowUps = ["Who paid late twice this year?", "Show Gulf Coast Paving’s invoices"];

export const exportFormats = ["PDF", "XLSX"];

// Numbered chips under the demo.
export const answerBlockParts = [
  "Text",
  "KPI cards",
  "Table",
  "Chart",
  "Assumptions",
  "Data as of",
  "Follow-ups",
  "Call & email",
];

// ---------------------------------------------------------------------------
// What you can ask
// ---------------------------------------------------------------------------

export const questionCategories = [
  { category: "Revenue", example: "What were sales by store last quarter?" },
  { category: "AR aging", example: "Who’s more than 60 days late?" },
  { category: "Payables", example: "What bills are due this week?" },
  { category: "Cash forecast", example: "Will we cover Friday’s fuel drafts?" },
  { category: "Profit & loss", example: "Why was September’s margin down?" },
  { category: "Sales by customer", example: "Which fleet accounts grew this year?" },
  { category: "Expenses", example: "What did we spend on repairs at store 104?" },
  { category: "Payments", example: "Did Bayou Freight pay last week?" },
  { category: "Inventory", example: "Which items haven’t moved in 90 days?" },
  { category: "Budgets & targets", example: "Are we on target for Q4 fuel margin?" },
];

// ---------------------------------------------------------------------------
// How a question is answered
// ---------------------------------------------------------------------------

export const answerPipelineSteps = [
  {
    title: "Planner",
    body: "A language model reads your question and writes a query plan against BigTom’s semantic layer. It never sees your numbers.",
  },
  {
    title: "SQL guard",
    body: "The plan becomes SQL that must pass an allowlist: read-only, approved views only, no surprises.",
  },
  {
    title: "Executor",
    body: "The query runs inside your tenant, under Postgres row-level security. Other companies’ rows don’t exist to it.",
  },
  {
    title: "Answer blocks",
    body: "Results come back as text, KPI cards, tables and charts, with assumptions and the time the data is from.",
  },
];

// ---------------------------------------------------------------------------
// Connections & sync
// ---------------------------------------------------------------------------

export const syncNotes = [
  "Tokens refresh on their own. If QuickBooks really rejects them, the connection is flagged “reauth required”.",
  "One widget per connector: connect it, edit it or reauthorize it.",
  "Sync history and per-stage logs for every connection.",
];

// status "Live" is shown in green, anything else is faded.
export const connectors = [
  { name: "QuickBooks Online", status: "Live" },
  { name: "Google Sheets", status: "Onboarding import" },
  { name: "Xero", status: "On request" },
  { name: "Zoho Books", status: "On request" },
];

// Stages animated by the "Sync now" demo.
export const syncStages = [
  { name: "Extract from QuickBooks", rows: 18420, mb: 6.1 },
  { name: "Load", rows: 18420, mb: 6.1 },
  { name: "Transform into your warehouse", rows: 18420, mb: 4.8 },
  { name: "Refresh semantic views", rows: 31, mb: 0.2 },
];

// ---------------------------------------------------------------------------
// Act on answers (the last card is the dark one)
// ---------------------------------------------------------------------------

export const answerActions = [
  {
    title: "Export to PDF or Excel",
    body: "Any answer, one click. Signed-in downloads whose links expire after a set number of days.",
    tag: "ar-aging-today.xlsx",
  },
  {
    title: "Email with the file attached",
    body: "BigTom drafts it to the customer’s address from QuickBooks, attaches the export, and waits for your OK.",
    tag: "statement-bayou.pdf",
  },
  {
    title: "Call from the answer",
    body: "Click a customer row. BigTom rings your phone first, then connects you. Or call from the browser with mute, keypad and hang-up.",
    tag: "(713) 555-0181",
  },
];

// ---------------------------------------------------------------------------
// Security
// ---------------------------------------------------------------------------

export const securityPoints = [
  {
    title: "Your tenant, your rows",
    body: "Every company gets an isolated warehouse with row-level security on every table.",
  },
  {
    title: "The model never sees your data",
    body: "OpenAI is used to plan queries only. Figures come from SQL on your data, never from the model.",
  },
  {
    title: "Credentials in a vault",
    body: "QuickBooks tokens are envelope-encrypted, and refreshed automatically when they expire.",
  },
  {
    title: "Sessions that can’t be replayed",
    body: "Short-lived access tokens, and a rotating refresh cookie. Reusing an old one revokes the session.",
  },
  {
    title: "Downloads that expire",
    body: "Exported PDFs and spreadsheets need you to be signed in, and their links lapse after a set number of days.",
  },
  {
    title: "Limits and usage on record",
    body: "Daily question limits per company, with the model and tokens used logged for every answer.",
  },
];

// ---------------------------------------------------------------------------
// Workspaces & team
// ---------------------------------------------------------------------------

// role "Invite pending" gets the amber badge.
export const teamMembers = [
  { name: "Maria Delgado", role: "Owner", initials: "MD" },
  { name: "J. Tran", role: "Member", initials: "JT" },
  { name: "Ray Patel", role: "Invite pending", initials: "RP" },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export const faqs = [
  {
    question: "Does BigTom make up numbers?",
    answer:
      "No. Every figure in an answer is the result of a SQL query run on your own synced data. The language model only plans the query.",
  },
  {
    question: "Which accounting systems do you support?",
    answer:
      "QuickBooks Online today, with a full history sync and then daily or twice-daily syncs. Google Sheets imports run during onboarding, and other systems are added on request.",
  },
  {
    question: "How fresh is the data?",
    answer:
      "A full history sync when you connect, then a sync once a day or twice a day, whichever you choose, plus a “Sync now” button whenever you want the latest.",
  },
  {
    question: "Can it really call and email my customers?",
    answer:
      "Yes, from any customer row in an answer. Calls ring your own phone first, or you can call from the browser. Emails are always shown to you before they go.",
  },
  {
    question: "Who on my team can see what?",
    answer: "Each company is its own workspace. You invite teammates by link and can remove them at any time.",
  },
  {
    question: "Can I take answers out of BigTom?",
    answer: "Any answer exports to PDF or Excel. Download links expire after a set number of days.",
  },
];

// ---------------------------------------------------------------------------
// Book a demo form
// ---------------------------------------------------------------------------

export const stationCountOptions = ["1–5", "6–25", "26–100", "100+"];
