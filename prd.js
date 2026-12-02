// prd.js: behaviour only. All content is already in index.html (pre-rendered by build.mjs),
// so the page reads in full without this script; this adds theme, polls, toggles and counters.
const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function boot() {
  initTheme();
  initStatus();
  initMetrics();
  document.querySelectorAll(".ship").forEach(card => { wireDecision(card); wireBuilt(card); });
  initSmoothScroll();
  requestAnimationFrame(() => document.body.classList.add("in"));
}

function initTheme() {
  const btn = document.getElementById("themeBtn"), icon = document.getElementById("themeIcon"), lbl = document.getElementById("themeLbl");
  const sysDark = () => matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = () => { const t = root.getAttribute("data-theme"); return t ? t === "dark" : sysDark(); };
  const paint = () => { const d = isDark(); icon.textContent = d ? "☾" : "☀"; lbl.textContent = d ? "dark" : "light"; };
  paint();
  btn.addEventListener("click", () => { root.setAttribute("data-theme", isDark() ? "light" : "dark"); paint(); });
}

// The status pill is pre-rendered with its final value; with motion allowed it flicks from "Draft" first.
function initStatus() {
  const sv = document.getElementById("statusVal");
  if (!sv || reduce) return;
  const to = sv.textContent, from = sv.dataset.from;
  sv.textContent = from;
  setTimeout(() => { sv.classList.add("swap"); setTimeout(() => { sv.textContent = to; sv.classList.remove("swap"); }, 240); }, 1000);
}

// Metrics are pre-rendered with their real values. Count up only when a tile scrolls into view,
// so a fast skim or a screenshot never shows zeros.
function initMetrics() {
  if (reduce || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { io.unobserve(en.target); countUp(en.target); }
  }), { threshold: 0.6 });
  document.querySelectorAll(".metric .v").forEach(v => io.observe(v));
}
function countUp(elm) {
  const to = +elm.dataset.to, pre = elm.dataset.prefix || "", suf = elm.dataset.suffix || "";
  let start = null; const dur = 1100;
  const step = ts => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1), e = 1 - Math.pow(1 - p, 3);
    elm.textContent = pre + Math.round(to * e).toLocaleString("en-GB") + suf;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// "Make the call": pick an option to reveal the decision, or skip straight to it.
function wireDecision(card) {
  const choices = card.querySelector(".choices"), reveal = card.querySelector(".reveal");
  if (!choices || !reveal) return;
  const head = card.querySelector(".revealHead"), skip = card.querySelector(".skip");
  const headline = head.dataset.headline;
  let done = false;
  const open = picked => {
    if (done) return; done = true;
    choices.classList.add("voted");
    choices.querySelectorAll(".choice").forEach(ch => { if (ch.dataset.mine) ch.classList.add("mine"); });
    if (picked) {
      picked.classList.add("picked");
      head.textContent = (picked.dataset.mine ? "Same call. " : "The other way. ") + headline;
    }
    if (skip) skip.hidden = true;
    setTimeout(() => reveal.classList.add("open"), picked ? 220 : 0);
  };
  choices.querySelectorAll(".choice").forEach(c => c.addEventListener("click", () => open(c)));
  if (skip) skip.addEventListener("click", () => open(null));
}

function wireBuilt(card) {
  const btn = card.querySelector(".built-toggle"), panel = card.querySelector(".built");
  if (!btn || !panel) return;
  btn.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
    btn.textContent = (isOpen ? "▾" : "▸") + " How it's built";
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const t = document.querySelector(a.getAttribute("href"));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
  }));
}

document.addEventListener("DOMContentLoaded", boot);
