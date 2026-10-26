// prd.data.js — content model for the PRD portfolio.
// Decision logs are REAL forks Snigdha faced. Triage Queue was built for Cloudflare's product manager
// assignment (kind: "teardown": a build plus platform write-up), not a competition fork. Draft copy marked TODO(snigdha) to confirm.

export const COPY = {
  title: ["Snigdha builds", "products that <u>think</u>."],
  version: "v2026.2",
  meta: { owner: "Snigdha Tiwari", role: "product manager who builds", base: "London", updated: "Sep 2026" },
  statusFrom: "Draft",
  statusTo: "Open to 2027 grad roles",
  thesis:
    "Most AI products stall at the demo. The work that matters starts after: deciding what to build, what to cut, " +
    "and what a model can't be trusted to do. That's the work I want to own, and this page is the evidence — " +
    "<em>decisions included</em>.",
  // One-paragraph summary — the whole page in 10 seconds.
  tldr:
    "Snigdha Tiwari — UCL Computer Science (major) and Economics (minor), graduating May 2027. I build AI products " +
    "and can show you the decisions behind them, not just the demos. Currently an AI Innovations &amp; Operations " +
    "intern at Cloudflare, where the automations I have shipped return 7+ hours a week to the People team. " +
    "Open to 2027 graduate product roles at the edge of applied AI.",
  // TODO(snigdha): confirm wording.
  problem:
    "The demo is the easy part. A model that works on the happy path will fail on a queue of real inputs, and the " +
    "failure is usually invisible until somebody reads the outputs one at a time. So the question I care about is " +
    "less “what should we build” than “how would we know if this is working” — and most AI products cannot answer " +
    "that about themselves.",
  // What this document argues / explicitly does not claim.
  goals: [
    "Show product <em>judgement</em> under real constraints — the calls, not just the outcomes.",
    "Prove end-to-end delivery: I design, build, and ship — not just prototype.",
    "Demonstrate the CS × Economics lens — build the thing <em>and</em> reason about its impact.",
  ],
  nonGoals: [
    "Not a research / PhD-track profile — I optimise for shipped product over publications.",
    "Not a pure front-end or pure back-end specialist — I work across the stack.",
    "Not claiming production scale yet — the evidence here is hackathon, internship, and self-directed work, shown honestly.",
  ],
  // TODO(snigdha): confirm wording.
  context:
    "Computer Science and Economics at UCL taught me to hold two lenses at once: how systems are built, and why " +
    "people and markets behave the way they do. It's the throughline from a fintech app to a tutoring model to " +
    "quantitative network research — I build the thing and reason about its impact.",
  // Lead line above the metrics grid.
  metricsLead:
    "What I'd want someone in my seat to move — and the evidence I've already moved it.",
  // Roles / domains I'm targeting, and what I'm not looking for.
  scopeIn: [
    "2027 graduate / new-grad roles in product management, applied AI, or AI product.",
    "Teams where I can <em>own product decisions and ship the code behind them</em>.",
    "London or US — open to relocation.",
  ],
  scopeOut: [
    "Roles with no product ownership or spec-to-ship autonomy.",
    "Pure research positions with no shipping.",
  ],
  // TODO(snigdha): confirm wording.
  roadmap:
    "Next: a 2027 graduate role where I can <em>own product decisions and ship the code behind them</em> — ideally " +
    "at the edge of applied AI. Currently shipping applied-AI automation at Cloudflare, and graduating from UCL in " +
    "May 2027.",
  // Honest open questions — the real-draft-PRD signal.
  openQuestions: [
    "Where does AI genuinely <em>earn</em> its place in a product — and where is a chatbot just the easy answer? (Working thesis from Triage Queue.)",
    "How do you keep product judgement sharp at production scale, not just at hackathon speed?",
    "What's the right balance between owning product decisions and going deep as an engineer — and does it have to be a tradeoff?",
  ],
};

export const METRICS = [
  { value: 9500, suffix: "+", label: "people reached\nfinancial-literacy programme", kind: "impact" },
  { value: 2, suffix: "×", label: "hackathon wins\nGoogle & Starling", kind: "impact" },
  { value: 19, suffix: "", label: "countries\nvolunteer network built", kind: "impact" },
  { value: 800, prefix: "₹", suffix: "K+", label: "funding raised\nITC · Christ · Goonj", kind: "impact" },
  // TODO(snigdha): confirm these two engineering figures.
  { value: 3, suffix: "", label: "builds shipped in <48h\nall placed (26 / 20 teams)", kind: "eng" },
  { value: 7, suffix: "+", label: "hours/week returned\nCloudflare People team automations", kind: "eng" },
];

export const PROJECTS = [
  {
    id: "pitchswitch",
    name: "PitchSwitch",
    date: "Jun 2026",
    sub: "Anticipatory World Cup match-switching · IBM Granite · Docling · Streamlit",
    tags: ["Applied AI", "IBM Granite", "ML + product", "live demo"],
    built:
      "How it's built: Metrica 25fps player tracking + StatsBomb events feed a per-match danger score and its " +
      "<em>rising-danger derivative</em>; a deterministic switch schedule fires off the danger differential; IBM " +
      "Granite writes each switch call, grounded by Docling in team primers and the Laws of the Game; IBM Watson " +
      "Text to Speech voices it; Streamlit renders the live feed on an HTML5 canvas.",
    decision: {
      constraint:
        "The whole promise is switching you to the action <em>before</em> the goal. But the AI narration (Granite) " +
        "adds latency — and if the cut waits on the model, you miss the exact moment the product exists to catch.",
      prompt: "Do you let the LLM drive the switch, or keep it out of the critical path?",
      options: [
        { id: "A", text: "One clean AI pipeline — Granite both picks the switch and narrates it." },
        {
          id: "B",
          text: "Decide the switch deterministically from the danger differential; Granite only writes the call.",
          mine: true,
        },
      ],
      readerSplit: { A: 52, B: 48 },
      verdict: {
        headline: "I shipped B.",
        reasoning:
          "The product's entire value is <em>anticipation</em> — a switch blocked on model latency defeats the point. " +
          "So the cut is deterministic (a rolling 90-second danger window and its time derivative), instant and " +
          "explainable on-screen, and Granite is used where it's actually additive: the spoken call, grounded by " +
          "Docling. <em>Granite writes the call, it doesn't pick it.</em> On real StatsBomb data it flagged goals " +
          "~71 seconds early.",
        badges: [
          { text: "~71s avg lead time · real StatsBomb data", win: true },
          { text: "IBM Granite · Docling · Watson TTS" },
          { text: "▶ live demo · github.com/snig-17/pitchswitch" },
        ],
      },
    },
  },
  {
    id: "gemma",
    name: "Gemma",
    date: "Mar 2026",
    sub: "AI personalised tutoring · Gemini API · Cloud TTS",
    tags: ["Product lead", "Gemini API", "Multimodal", "26 teams"],
    built:
      "How it's built: a multimodal input pipeline (text, image, whiteboard) into the Gemini API, Google Cloud TTS " +
      "for audio, and a persistent session store so a learner's progress carries across sessions.",
    decision: {
      constraint: "Hour 20 of 24. Judges score in four hours. The build is stable but plain.",
      prompt: "Do you polish the live demo, or ship multimodal whiteboard input?",
      options: [
        { id: "A", text: "Polish the demo — safe, clean, judged well on presentation." },
        { id: "B", text: "Ship multimodal whiteboard — riskier, but a real differentiator.", mine: true },
      ],
      readerSplit: { A: 61, B: 39 },
      verdict: {
        headline: "I shipped B.",
        reasoning:
          "“Best Use of Gemini” is judged on <em>how deeply you use the API</em>, not demo gloss. Multimodal input " +
          "(text, image, whiteboard) was the one thing a polished-but-shallow build couldn't fake. I bet the four " +
          "hours on differentiation over safety — and briefed the pitch to lead with it.",
        badges: [{ text: "🏆 2nd place · 26 projects", win: true }, { text: "Google — Best Use of Gemini" }],
      },
    },
  },
  {
    id: "splitstar",
    name: "SplitStar",
    date: "Oct 2025",
    sub: "Gamified debt-repayment · Next.js · TypeScript · Supabase",
    tags: ["Full-stack", "Product", "5-person team", "20 teams"],
    built:
      "How it's built: Next.js + TypeScript front end on Supabase, REST-driven smart-settlement logic, a real-time " +
      "leaderboard, and a mascot-led nudge system. I designed the rewards economy — points redeemable for vouchers, " +
      "cashback, and fractional stocks.",
    decision: {
      constraint:
        "The brief was gamify expense-splitting. We went deep on the splitting engine and looked back at that brief " +
        "too late — bolting real gamification on now would be rushed and sloppy.",
      prompt: "Cram gamification in before the buzzer, or reframe it?",
      options: [
        { id: "A", text: "Force the gamification features in now — it literally matches the brief." },
        {
          id: "B",
          text: "Don't ship it half-baked. Reframe gamification as a loyalty feature, and back the rest with a phased GTM plan.",
          mine: true,
        },
      ],
      readerSplit: { A: 58, B: 42 },
      verdict: {
        headline: "I shipped B.",
        reasoning:
          "A half-baked feature reads worse than a deliberate one — judges can smell rushed. I reframed gamification " +
          "as a <em>loyal-user retention layer</em> (modelled on Beli), built from prior knowledge, and turned the gap " +
          "into a phased GTM rollout showing exactly what ships and when. A scope miss became a product-maturity story.",
        badges: [{ text: "🏆 Overall Winner · £1,000 · 20 teams", win: true }, { text: "Starling Bank Prize" }],
      },
    },
  },
  {
    id: "triage-queue",
    name: "Triage Queue",
    date: "Feb 2026",
    sub: "AI feedback triage · Cloudflare Workers AI · Llama 3.1",
    tags: ["Cloudflare", "PM assignment", "LLM pipeline", "UX teardown"],
    kind: "teardown",
    built:
      "How it's built: an async LLM pipeline on Cloudflare Workers AI, Workflows and D1 that scores ingested " +
      "feedback for sentiment, severity (1–5) and business risk (1–5) and combines them into a priority, with " +
      "prompt engineering to make Llama 3.1 emit reliable structured output. Three tables (feedback, analysis, " +
      "overrides) back a human-in-the-loop layer: a product manager can approve, reject or rerun any analysis, " +
      "with a full audit trail. Tried across multiple employee interfaces (dashboard, chatbot).",
    brief:
      "Built for Cloudflare's product manager assignment, on Cloudflare's own stack: a tool that scores incoming " +
      "customer feedback with AI and ranks it into a priority queue, tried across several employee interfaces to " +
      "see which one people actually want, plus three developer-platform friction points, each with a suggested fix.",
    finding: {
      headline: "Use AI with intention.",
      reasoning:
        "A chatbot is too easy to reach for — the sharper question is whether AI is needed <em>at all</em>. Watching " +
        "how people actually triage, they don't want a conversation; they want the <em>whole queue at a glance with " +
        "what's urgent surfaced</em>. AI earns its place in the sorting and prioritisation, not the interface.",
      badges: [
        { text: "Cloudflare PM assignment", win: true },
        { text: "Cloudflare Workers AI · Llama 3.1" },
        { text: "github.com/snig-17/triage-queue" },
      ],
    },
  },
];

export const CHANGELOG = [
  { ver: "v2026.3", date: "Jul 2026 – Dec 2026", org: "Cloudflare", role: "AI Innovations & Operations Intern", loc: "London", note: "Ran discovery across the People team, then shipped AI agents automating payroll and benefits workflows across multiple regions, plus a global onboarding dashboard presented to the whole function — 7+ hours/week returned. Extended part time through December." },
  { ver: "v2026.2", date: "Jun – Jul 2026", org: "The Ditchley Foundation", role: "Networks Research Intern", loc: "Oxford, UK", note: "Neo4j/Cypher pipeline and network analysis. Shipped Connector Insights, the dashboard the Networks team adopted for deciding who to engage next." },
  { ver: "v2025.2", date: "Apr 2025", org: "EY-Parthenon", role: "Transaction Strategy & Execution Intern", loc: "Bangalore", note: "Buy-side operational + tech due diligence. EY NextGen UK Finalist 2025." },
  { ver: "v2024.1", date: "Aug 2022 – May 2024", org: "Ladki Padhao", role: "Head of Design & Scaling", loc: "Bangalore", note: "Financial-literacy programme: 9,500+ reached, ₹800K+ raised, Diana Award." },
  { ver: "edu", date: "Sep 2024 – May 2027", org: "University College London", role: "BASc Computer Science (major), Economics (minor)", loc: "London", note: "Years 1 and 2: First Class average, including 98% in Logic, Computation & Language Theory." },
];

// TODO(snigdha): confirm which photographs map where.
export const FIGURES = [
  { after: "context", src: "assets/8C911BC3-FE84-4AC2-B462-EFB439B15FAA_1_105_c.jpeg", caption: "Fig 1 — Aerial. Shot by S. Tiwari." },
  { after: "roadmap", src: "assets/D213B68B-B8D2-4269-AA4F-341FA1EFDCC3_1_105_c.jpeg", caption: "Fig 2 — Coastline. Shot by S. Tiwari." },
];
