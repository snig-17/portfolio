// prd.data.js: content model for the PRD portfolio.
// Every fact here matches Snigdha's CV bank (Grad Job Apps Project, "CV bank decisions", 2 Dec 2026).
// Decision logs are real forks she faced. After editing this file, run `node build.mjs`
// to write the content into index.html (the page is pre-rendered, so it reads without JavaScript).

export const COPY = {
  title: ["Snigdha builds", "products that <u>think</u>."],
  version: "v2026.12",
  docStatus: "approved",
  meta: { owner: "Snigdha Tiwari", role: "product manager who builds", base: "London", updated: "Dec 2026" },
  statusFrom: "Draft",
  statusTo: "Open to 2027 graduate product roles",
  pageTitle: "Snigdha Tiwari · product manager who builds",
  pageDescription:
    "Snigdha Tiwari: UCL Computer Science and Economics, graduating May 2027. Shipped a payroll tool now live in six " +
    "countries at Cloudflare and consults for Orange Innovation's UX team on AI agents. Open to 2027 graduate product roles.",
  thesis:
    "Most AI products stall at the demo. The work that matters starts after: deciding what to build, what to cut, " +
    "and what a model can't be trusted to do. That's the work I want to own, and this page is the evidence, " +
    "<em>decisions included</em>.",
  // One-paragraph summary: the whole page in ten seconds.
  tldr:
    "UCL Computer Science (major) and Economics (minor), graduating May 2027, predicted First. At Cloudflare I " +
    "built a payroll tool that is now live in six countries and saves 10 hours a month per region. I'm also a " +
    "student consultant to Orange Innovation's UX team, on how people will trust AI agents that call, message and " +
    "act for them. Open to 2027 graduate product roles.",
  problem:
    "The demo is the easy part. A model that works on the happy path will fail on a queue of real inputs, and the " +
    "failure is usually invisible until somebody reads the outputs one at a time. So the question I care about is " +
    "less “what should we build” than “how would we know if this is working”, and most AI products cannot answer " +
    "that about themselves.",
  goals: [
    "Show product <em>judgement</em> under real constraints: the calls, not just the outcomes.",
    "Start from users: watch the work and map the pain points before deciding what to build.",
    "Prove delivery: I scope, build and ship, with the release bar set before go-live.",
  ],
  nonGoals: [
    "Not a research or PhD-track profile: I optimise for shipped product over publications.",
    "Not a specialist engineer: I build so I can prototype, test and ship product decisions.",
    "Not claiming more than I've done: every figure on this page is one I can explain.",
  ],
  context:
    "Computer Science and Economics at UCL taught me to hold two lenses at once: how systems are built, and why " +
    "people and markets behave the way they do. It runs from a payroll tool at Cloudflare to a client project with " +
    "Orange's UX team: I build the thing and reason about its impact.",
  metricsLead: "What I'd want someone in my seat to move, and the evidence I've already moved it.",
  scopeIn: [
    "2027 graduate roles in product management and product ownership, especially applied AI and consumer products.",
    "Teams where I can <em>own product decisions</em> and work closely with design and engineering.",
    "London, or open to relocation.",
  ],
  scopeOut: [
    "Roles with no product ownership or spec-to-ship autonomy.",
    "Pure research positions with no shipping.",
  ],
  roadmap:
    "Next: a 2027 graduate product role where I can <em>own decisions from user research to launch</em>. Until " +
    "then: finishing at Cloudflare in December, the Orange project, and graduating from UCL in May 2027.",
  // Honest open questions: the real-draft-PRD signal.
  openQuestions: [
    "Where does AI genuinely <em>earn</em> its place in a product, and where is a chatbot just the easy answer? (Working thesis from Triage Queue.)",
    "When an AI agent acts for someone, which steps should it always hand back to the person? (Working question from the Orange project.)",
    "How do you keep product judgement sharp at production scale, not just at hackathon speed?",
  ],
};

export const METRICS = [
  { value: 6, suffix: "", label: "countries live\nCloudflare payroll tool", kind: "eng" },
  { value: 10, suffix: "h", label: "saved a month, per region\nsame tool", kind: "eng" },
  { value: 12, suffix: "", label: "months of payroll back-tested\nzero mismatches before go-live", kind: "eng" },
  { value: 42, suffix: "", label: "dated signals scanned\nOrange AI-agents research", kind: "impact" },
  { value: 9500, suffix: "+", label: "women reached\nfinancial-literacy nonprofit", kind: "impact" },
  { value: 2, suffix: "", label: "hackathon awards\nGoogle & Starling Bank", kind: "impact" },
];

export const PROJECTS = [
  {
    id: "payroll",
    name: "Payroll exceptions tool",
    date: "Jul 2026 – Dec 2026",
    sub: "Cloudflare · Workday reports to the ADP payroll file · built with AI coding agents",
    tags: ["Cloudflare", "Internal product", "Discovery to launch", "Live in production"],
    built:
      "How it was built: it started with discovery. I shadowed all four members of an internal customer team, " +
      "logged their tools, time cost and pain points, and ranked the bottlenecks into a prioritised automation " +
      "roadmap. This was its highest-impact item. I scoped feasibility with engineering, then built a tool that " +
      "compiles up to 17 Workday reports and flags the manual exceptions for the operations team to approve before " +
      "the ADP file is sent. Personal data is sanitised so none of it reaches the models, and the tool keeps nothing " +
      "after a session.",
    decision: {
      constraint:
        "The tool worked in testing. But a payroll error lands in someone's bank account, and ADP is set up " +
        "differently in some countries.",
      prompt: "Launch everywhere at once, or gate each country on proof?",
      options: [
        { id: "A", text: "Roll out to every region at once, to save the most hours soonest." },
        {
          id: "B",
          text: "Set a release bar first: back-test against 12 months of real payroll files, and go live country by country only at zero mismatches.",
          mine: true,
        },
      ],
      verdict: {
        headline: "I shipped B.",
        reasoning:
          "In payroll, one wrong file costs more trust than the tool saves in hours. Setting the bar before go-live " +
          "made “ready” a number, not a feeling. It went live in six countries across EMEA and Asia-Pacific; the " +
          "Americas and countries with different ADP configurations were held back, and the operations team still " +
          "checks the final file. <em>The tool flags; people decide.</em>",
        badges: [
          { text: "Live in 6 countries", win: true },
          { text: "10 hours a month saved per region" },
          { text: "12-month back-test · 0 mismatches" },
        ],
      },
    },
  },
  {
    id: "orange",
    name: "Orange: trust in AI agents",
    date: "Oct 2026 – now",
    sub: "UCL consultancy project · Orange Innovation's UX team",
    tags: ["Client project", "UX research", "AI agents", "Presented to the CPO"],
    built:
      "How it's run: desk research, with client check-ins with Orange Innovation's UX Director and two design " +
      "leads, structured with the Double Diamond. My work: a register of 42 dated signals on AI in communication, " +
      "with three focus options scored against written rules drawn from the client's priorities; the team's " +
      "scenario of a customer sending an AI agent to query an unexpected mobile bill, mapping each point where the " +
      "agent must pause for the customer to approve, decline or take over; and an assessment of six business-model " +
      "scenarios for Orange as agents mediate customer contact.",
    decision: {
      constraint:
        "Orange's brief spanned three strands: AI-driven communication, trust and safety, and telecoms business " +
        "models. By the second check-in we had narrowed to one sharp question, and the client told us we had " +
        "narrowed too quickly.",
      prompt: "Defend the sharp question, or widen out again?",
      options: [
        { id: "A", text: "Defend it: a narrow question makes for a deeper report." },
        {
          id: "B",
          text: "Widen again: map customer needs across all three strands first, then narrow with the client.",
          mine: true,
        },
      ],
      verdict: {
        headline: "We went with B.",
        reasoning:
          "The client knows its context better than our desk research does. Widening first meant the shortlist of " +
          "needs would come from evidence across all three strands, not from our first guess. It led to the " +
          "current direction: how people will trust <em>AI agents that call, message and act for them</em>, and " +
          "what role that opens for Orange, with families as the first focus. We have since presented our findings " +
          "to Orange's Chief Product Officer.",
        badges: [
          { text: "Presented to Orange's CPO", win: true },
          { text: "42 dated signals" },
          { text: "Double Diamond" },
        ],
      },
    },
  },
  {
    id: "gemma",
    name: "Gemma",
    date: "Mar 2026",
    sub: "AI tutor that coaches students towards an answer · Gemini API · Cloud TTS",
    tags: ["PM", "Gemini API", "Multimodal", "Four-person team"],
    built:
      "How it's built: a multimodal input pipeline (text, image, whiteboard) into the Gemini API, Google Cloud TTS " +
      "for audio, and a persistent session store so a learner's progress carries across sessions.",
    decision: {
      constraint: "Hour 20 of 24. Judges score in four hours. The build is stable but plain.",
      prompt: "Do you polish the live demo, or ship multimodal whiteboard input?",
      options: [
        { id: "A", text: "Polish the demo: safe, clean, judged well on presentation." },
        { id: "B", text: "Ship multimodal whiteboard: riskier, but a real differentiator.", mine: true },
      ],
      verdict: {
        headline: "I shipped B.",
        reasoning:
          "“Best Use of Gemini” is judged on <em>how deeply you use the API</em>, not demo gloss. Multimodal input " +
          "(text, image, whiteboard) was the one thing a polished-but-shallow build couldn't fake. I bet the four " +
          "hours on differentiation over safety, and briefed the pitch to lead with it.",
        badges: [{ text: "Google's Best Use of Gemini", win: true }, { text: "PM on a four-person team" }],
      },
    },
  },
  {
    id: "splitstar",
    name: "SplitStar",
    date: "Oct 2025",
    sub: "Mobile-first expense-splitting app · Next.js · TypeScript · Supabase",
    tags: ["Fintech", "Product", "Five-person team", "48 hours"],
    built:
      "How it's built: Next.js and TypeScript on Supabase, settlement logic, a real-time leaderboard and a " +
      "mascot-led nudge system. I designed the rewards economy: paying on time earns points redeemable for " +
      "vouchers, cashback and fractional stocks, designed so it could fund itself.",
    decision: {
      constraint:
        "The brief was to gamify expense-splitting. We went deep on the splitting engine and looked back at the " +
        "brief too late: bolting real gamification on now would be rushed and sloppy.",
      prompt: "Cram gamification in before the buzzer, or reframe it?",
      options: [
        { id: "A", text: "Force the gamification features in now: it literally matches the brief." },
        {
          id: "B",
          text: "Don't ship it half-baked. Reframe gamification as a loyalty feature, and back the rest with a phased go-to-market plan.",
          mine: true,
        },
      ],
      verdict: {
        headline: "I shipped B.",
        reasoning:
          "A half-baked feature reads worse than a deliberate one. I reframed gamification as a <em>loyal-user " +
          "retention layer</em> (modelled on Beli) and turned the gap into a phased rollout showing exactly what " +
          "ships and when. A scope miss became a product-maturity story.",
        badges: [{ text: "Overall Winner · £1,000", win: true }, { text: "Starling Bank Prize" }, { text: "Demoed live to Starling engineers" }],
      },
    },
  },
  {
    id: "pitchswitch",
    name: "PitchSwitch",
    date: "Jun 2026",
    sub: "Anticipatory World Cup match-switching · IBM Granite · Docling · Streamlit",
    tags: ["Applied AI", "IBM Granite", "ML + product", "Live demo"],
    built:
      "How it's built: Metrica 25fps player tracking and StatsBomb events feed a per-match danger score and its " +
      "<em>rising-danger derivative</em>; a deterministic switch schedule fires off the danger differential; IBM " +
      "Granite writes each switch call, grounded by Docling in team primers and the Laws of the Game; IBM Watson " +
      "Text to Speech voices it; Streamlit renders the live feed on an HTML5 canvas.",
    decision: {
      constraint:
        "The whole promise is switching you to the action <em>before</em> the goal. But the AI narration (Granite) " +
        "adds latency, and if the cut waits on the model, you miss the exact moment the product exists to catch.",
      prompt: "Do you let the LLM drive the switch, or keep it out of the critical path?",
      options: [
        { id: "A", text: "One clean AI pipeline: Granite both picks the switch and narrates it." },
        {
          id: "B",
          text: "Decide the switch deterministically from the danger differential; Granite only writes the call.",
          mine: true,
        },
      ],
      verdict: {
        headline: "I shipped B.",
        reasoning:
          "The product's entire value is <em>anticipation</em>: a switch blocked on model latency defeats the point. " +
          "So the cut is deterministic (a rolling 90-second danger window and its time derivative), instant and " +
          "explainable on screen, and Granite is used where it's actually additive: the spoken call, grounded by " +
          "Docling. <em>Granite writes the call, it doesn't pick it.</em> On the test matches it flagged goals " +
          "about 71 seconds early on average.",
        badges: [
          { text: "~71s average lead time on test matches", win: true },
          { text: "IBM Granite · Docling · Watson TTS" },
          { text: "github.com/snig-17/pitchswitch" },
        ],
      },
    },
  },
  {
    id: "triage-queue",
    name: "Triage Queue",
    date: "Feb 2026",
    sub: "AI feedback triage · Cloudflare Workers AI · Llama 3.1",
    tags: ["Self-directed", "Cloudflare stack", "LLM pipeline", "UX teardown"],
    kind: "teardown",
    built:
      "How it's built: an async LLM pipeline on Cloudflare Workers AI, Workflows and D1 that scores ingested " +
      "feedback for sentiment, severity (1 to 5) and business risk (1 to 5) and combines them into a priority, with " +
      "prompt engineering to make Llama 3.1 emit reliable structured output. Three tables (feedback, analysis, " +
      "overrides) back a human-in-the-loop layer: a product manager can approve, reject or rerun any analysis, " +
      "with a full audit trail. Tried across multiple employee interfaces (dashboard, chatbot).",
    brief:
      "Built to learn Cloudflare's developer platform before my internship, on Cloudflare's own stack: a tool that " +
      "scores incoming customer feedback with AI and ranks it into a priority queue, tried across several interfaces " +
      "to see which one people actually want, plus three developer-platform friction points, each with a suggested fix.",
    finding: {
      headline: "Use AI with intention.",
      reasoning:
        "A chatbot is too easy to reach for: the sharper question is whether AI is needed <em>at all</em>. People " +
        "triaging feedback don't want a conversation; they want the <em>whole queue at a glance with what's urgent " +
        "surfaced</em>. AI earns its place in the sorting and prioritisation, not the interface.",
      badges: [
        { text: "Three platform friction points, with fixes", win: true },
        { text: "Cloudflare Workers AI · Llama 3.1" },
        { text: "github.com/snig-17/triage-queue" },
      ],
    },
  },
];

export const CHANGELOG = [
  { ver: "v2026.4", date: "Oct 2026 – now", org: "Orange Innovation, UX team", role: "Student Consultant · UCL Knowledge Economy Consultancy Project", loc: "London", note: "Team of four researching how people will trust AI agents that act for them, and what role that opens for Orange. Built a 42-signal horizon scan, own the team's AI-agent billing scenario, and presented findings to Orange's Chief Product Officer." },
  { ver: "v2026.3", date: "Jul 2026 – Dec 2026", org: "Cloudflare", role: "AI Innovations Intern", loc: "London", note: "Shadowed an internal customer team to build a prioritised automation roadmap (7+ hours a week), then shipped a payroll tool now live in six countries, saving 10 hours a month per region. As EMEA representative on a three-region team, wrote the product requirements for a global onboarding dashboard. Extended part time through December." },
  { ver: "v2026.2", date: "Jun 2026 – Jul 2026", org: "The Ditchley Foundation", role: "Quantitative Research Intern", loc: "Oxford, UK", note: "Shipped Connector Insights, the dashboard the Networks team adopted for deciding who to engage next, on a Python and Cypher pipeline over Neo4j. Recommended simple coverage metrics over PageRank so users could see why each contact was suggested." },
  { ver: "v2025.2", date: "Apr 2025", org: "EY-Parthenon", role: "Transaction Strategy & Execution Intern", loc: "Bangalore", note: "Buy-side technology due diligence case study on a cloud HR software company; built a four-part assessment framework and presented it to senior management. EY NextGen UK Finalist 2025." },
  { ver: "v2024.1", date: "Aug 2022 – May 2024", org: "Ladki Padhao", role: "Head of Design & Scaling", loc: "Bangalore", note: "Financial-literacy nonprofit for women: scaled from a local pilot to 9,500+ beneficiaries across 12 states, led a 19-country volunteer network and secured INR 800,000+. Diana Award (organisation)." },
  { ver: "edu", date: "Sep 2024 – May 2027", org: "University College London", role: "BASc Computer Science (major), Economics (minor)", loc: "London", note: "Predicted First Class Honours. First Class average in Years 1 and 2, including 98% in Logic, Computation & Language Theory." },
];

export const FIGURES = [
  { after: "context", src: "assets/8C911BC3-FE84-4AC2-B462-EFB439B15FAA_1_105_c.jpeg", caption: "Fig 1 · Aerial. Shot by S. Tiwari." },
  { after: "roadmap", src: "assets/D213B68B-B8D2-4269-AA4F-341FA1EFDCC3_1_105_c.jpeg", caption: "Fig 2 · Coastline. Shot by S. Tiwari." },
];

export const LINKS = [
  { href: "https://www.linkedin.com/in/snigdha-tiwari-0b6227251/", txt: "in/snigdha-tiwari" },
  { href: "https://github.com/snig-17", txt: "@snig-17" },
  { href: "mailto:snigdha.tiwari.24@ucl.ac.uk", txt: "snigdha.tiwari.24@ucl.ac.uk" },
];
