// build.mjs: pre-renders prd.data.js into index.html.
// Run after editing prd.data.js:   node build.mjs
// No dependencies. Everything between the BUILD markers in index.html is regenerated.
import { readFileSync, writeFileSync } from "node:fs";
import { main, meta } from "./render.js";

const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
let html = readFileSync("index.html", "utf8");

const swap = (start, end, content) => {
  const a = html.indexOf(start), b = html.indexOf(end);
  if (a < 0 || b < a) throw new Error(`Markers not found: ${start}`);
  html = html.slice(0, a + start.length) + content + html.slice(b);
};

swap("<!-- BUILD:HEAD -->", "<!-- /BUILD:HEAD -->", `
    <title>${esc(meta.title)}</title>
    <meta name="description" content="${esc(meta.description)}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${esc(meta.title)}">
    <meta property="og:description" content="${esc(meta.description)}">
    <meta property="og:url" content="https://snigdhatiwari.me/">
    <meta name="twitter:card" content="summary">
    <link rel="canonical" href="https://snigdhatiwari.me/">
    `);
swap("<!-- BUILD:VERSION -->", "<!-- /BUILD:VERSION -->", `<span id="verStamp">${meta.version}</span><span class="dot">·</span>${esc(meta.docStatus)}`);
swap("<!-- BUILD:MAIN -->", "<!-- /BUILD:MAIN -->", main());

writeFileSync("index.html", html);
console.log("index.html rebuilt from prd.data.js");
