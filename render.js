// render.js: pure functions that turn prd.data.js into HTML strings.
// Used by build.mjs to pre-render index.html, so the page reads in full
// without JavaScript (search engines, link previews, recruiters' tools).
import { COPY, METRICS, PROJECTS, CHANGELOG, FIGURES, LINKS } from "./prd.data.js";

const attr = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function cover() {
  const m = COPY.meta;
  return `
    <div class="kicker rise d1"><b>Product Requirements Doc</b> <span class="dot">/</span> the human, specced</div>
    <div class="metaline rise d2">
      <span class="k">owner:</span>&nbsp;<span>${m.owner}</span>
      <span class="k">role:</span>&nbsp;<span>${m.role}</span>
      <span class="k">base:</span>&nbsp;<span>${m.base}</span>
      <span class="k">updated:</span>&nbsp;<span>${m.updated}</span>
    </div>
    <h1 class="title rise d2">${COPY.title[0]}<br>${COPY.title[1].replace("<u>", '<u class="u">')}<span class="draw"></span></h1>
    <p class="thesis rise d3">${COPY.thesis}</p>
    <div class="status-row rise d4">
      <span class="pill hot"><span class="led"></span>Status:&nbsp;<span id="statusVal" class="statusval" data-from="${attr(COPY.statusFrom)}">${COPY.statusTo}</span></span>
      <span class="pill"><span class="led"></span>Format: living spec</span>
      <span class="pill"><span class="led"></span>Last review: ${m.updated}</span>
    </div>`;
}

export function twoCol(posTitle, posItems, negTitle, negItems) {
  const col = (cls, title, items) =>
    `<div class="speccol ${cls}"><h3>${title}</h3><ul class="speclist ${cls}">${items.map(i => `<li>${i}</li>`).join("")}</ul></div>`;
  return col("pos", posTitle, posItems) + col("neg", negTitle, negItems);
}

export function metrics() {
  return METRICS.map((m, i) => `
    <div class="metric rise d${(i % 5) + 1} ${m.kind === "eng" ? "eng" : ""}">
      <div class="v" data-to="${m.value}" data-prefix="${attr(m.prefix || "")}" data-suffix="${attr(m.suffix || "")}">${(m.prefix || "") + m.value.toLocaleString("en-GB") + (m.suffix || "")}</div>
      <div class="l">${m.label.replace(/\n/g, "<br>")}</div>
    </div>`).join("");
}

function head(p, i) {
  return `
      <div class="ship-head"><div>
        <div class="idx">SHIP 0${i + 1} / 0${PROJECTS.length}</div>
        <h2>${p.name}</h2><div class="sub">${p.sub}</div>
      </div><div class="idx">${p.date}</div></div>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>`;
}
const badges = list => `<div class="outcome">${list.map(b => `<span class="badge ${b.win ? "win" : ""}">${b.text}</span>`).join("")}</div>`;
const built = p => `
      <button class="built-toggle" type="button" aria-expanded="false">▸ How it's built</button>
      <div class="built">${p.built}</div>`;

export function projects() {
  return PROJECTS.map((p, i) => {
    if (p.kind === "teardown") {
      const f = p.finding;
      return `
    <section class="ship" id="ship-${p.id}">${head(p, i)}
      <div class="constraint"><span class="lab">BRIEF ▸</span><span>${p.brief}</span></div>
      <div class="finding">
        <div class="lab"><span class="box">✓</span> FINDING · what I took away</div>
        <h3>${f.headline}</h3>
        <p>${f.reasoning}</p>
        ${badges(f.badges)}
      </div>${built(p)}
    </section>`;
    }
    const d = p.decision;
    return `
    <section class="ship" id="ship-${p.id}">${head(p, i)}
      <div class="constraint"><span class="lab">CONSTRAINT ▸</span><span>${d.constraint}</span></div>
      <p class="prompt">${d.prompt}</p>
      <p class="prompt-hint js-only">// make the call, then see mine</p>
      <div class="choices">${d.options.map(o => `
        <button class="choice" type="button" data-opt="${o.id}" ${o.mine ? 'data-mine="1"' : ""}>
          <span class="yours">your call</span><span class="hers">${d.verdict.headline.startsWith("We") ? "We chose this" : "I chose this"}</span>
          <span class="opt">OPTION ${o.id}</span><span class="txt">${o.text}</span>
        </button>`).join("")}</div>
      <button class="skip js-only" type="button">Skip to the decision ▾</button>
      <div class="reveal">
        <div class="verdict"><span class="box">✓</span> DECISION LOGGED · the actual call</div>
        <h3 class="revealHead" data-headline="${attr(d.verdict.headline)}">${d.verdict.headline}</h3>
        <p>${d.verdict.reasoning}</p>
        ${badges(d.verdict.badges)}
      </div>${built(p)}
    </section>`;
  }).join("");
}

export function changelog() {
  return CHANGELOG.map(c => `
    <div class="rel">
      <div class="ver">${c.ver}<br><span style="color:var(--faint)">${c.date}</span></div>
      <div><h4>${c.org}</h4><div class="role">${c.role} · ${c.loc}</div><div class="note">${c.note}</div></div>
    </div>`).join("");
}

export function openQuestions() {
  return COPY.openQuestions.map((q, i) => `<li><span class="q">Q${i + 1}</span><span>${q}</span></li>`).join("");
}

export function appendix() {
  return LINKS.map(l => `<a href="${l.href}"${l.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${l.txt}</a>`).join("");
}

export function figure(after) {
  const f = FIGURES.find(x => x.after === after);
  return f ? `<figure class="figure rise"><img src="${f.src}" alt="${attr(f.caption)}" loading="lazy"><figcaption>${f.caption}</figcaption></figure>` : "";
}

export function main() {
  return `
    <section class="cover" id="cover">${cover()}</section>
    <section class="tldr rise" id="tldr"><span class="lab">TL;DR</span><p id="tldrCopy">${COPY.tldr}</p></section>
    <section id="problem"><div class="section-label rise"><span class="n">§1</span> Problem</div><p class="thesis">${COPY.problem}</p></section>
    <section id="goals"><div class="section-label rise"><span class="n">§2</span> Goals &amp; non-goals</div><div class="twocol rise">${twoCol("Goals", COPY.goals, "Non-goals", COPY.nonGoals)}</div></section>
    <section id="context"><div class="section-label rise"><span class="n">§3</span> Context</div><p class="thesis">${COPY.context}</p></section>
    ${figure("context")}
    <div class="section-label rise"><span class="n">§4</span> Success metrics · what good looks like</div>
    <section id="metricsLead"><p class="thesis">${COPY.metricsLead}</p></section>
    <section class="metrics" id="metricMount">${metrics()}</section>
    <div class="section-label rise"><span class="n">§5</span> Shipped · decision log</div>
    <section id="shipped"><div id="projectMounts">${projects()}</div></section>
    <section id="scope"><div class="section-label rise"><span class="n">§6</span> Scope</div><div class="twocol rise">${twoCol("In scope", COPY.scopeIn, "Out of scope", COPY.scopeOut)}</div></section>
    <div class="section-label rise"><span class="n">§7</span> Changelog</div>
    <section class="changelog" id="changelogMount">${changelog()}</section>
    <div class="section-label rise"><span class="n">§8</span> Roadmap</div>
    <section id="roadmap"><p class="roadmap">${COPY.roadmap}</p></section>
    ${figure("roadmap")}
    <div class="section-label rise"><span class="n">§9</span> Open questions</div>
    <section id="openq"><ul class="openq">${openQuestions()}</ul></section>
    <div class="section-label rise"><span class="n">§10</span> Appendix</div>
    <section class="appendix" id="appendixMount">${appendix()}</section>
  `;
}

export const meta = { title: COPY.pageTitle, description: COPY.pageDescription, version: COPY.version, docStatus: COPY.docStatus };
