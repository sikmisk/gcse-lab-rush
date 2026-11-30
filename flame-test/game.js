/* Flame Test: GCSE AQA Chemistry quiz game. Single file, no build step. */
(function () {
"use strict";

// ---------- utils ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function hash(str) { let h = 2166136261 >>> 0; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function shuffle(arr, r = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function todayStr(d = new Date()) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function addDays(s, n) { const [y, m, d] = s.split("-").map(Number); const dt = new Date(y, m - 1, d + n); return todayStr(dt); }
const store = {
  get(k, def) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};
function toast(msg, ms = 2200) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

// ---------- tiers ----------
const TIERS = [
  { el: "Sodium", sym: "Na", name: "Common", pts: 1, outer: "#ff8a00", mid: "#ffa21f", core: "#fff2c4", color: "#ffa21f", ink: "#2a1300", emoji: "🟨" },
  { el: "Calcium", sym: "Ca", name: "Uncommon", pts: 2, outer: "#d8401c", mid: "#ff5a2e", core: "#ffd2b8", color: "#ff5a2e", ink: "#2a0900", emoji: "🟧" },
  { el: "Lithium", sym: "Li", name: "Rare", pts: 3, outer: "#b10a2c", mid: "#e8173d", core: "#ffc0cc", color: "#e8173d", ink: "#fff", emoji: "🟥" },
  { el: "Potassium", sym: "K", name: "Epic", pts: 5, outer: "#9a5ae0", mid: "#c58cff", core: "#f2e3ff", color: "#c58cff", ink: "#1d0b33", emoji: "🟪" },
  { el: "Copper", sym: "Cu", name: "Legendary", pts: 8, outer: "#1fbf7d", mid: "#2fe39a", core: "#d6fff0", color: "#2fe39a", ink: "#05170f", emoji: "🟩" },
];
const BLUE = { outer: "#3159d6", mid: "#6ec6ff", core: "#e0f4ff" };
function tierForPct(p) { return p >= 20 ? 0 : p >= 10 ? 1 : p >= 5 ? 2 : p >= 2 ? 3 : 4; }

// ---------- question bank ----------
const TOPICS = window.FT_TOPICS;
const UPPER = { dna: "DNA", rna: "RNA", pvc: "PVC", ptfe: "PTFE", pet: "PET", lpg: "LPG", rf: "Rf", nmr: "NMR", pe: "PE", pp: "PP", ps: "PS" };
function splitAlts(s) { const out = []; let depth = 0, cur = ""; for (const ch of s) { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "|" && depth === 0) { out.push(cur); cur = ""; } else cur += ch; } out.push(cur); return out.map((x) => x.trim()).filter(Boolean); }
function prettify(a) {
  if (UPPER[a]) return UPPER[a];
  if (/^[a-z]{1,3}\d|\/|^\(/.test(a)) return a.replace(/(\D)3\b/g, "$1³");
  return (a.charAt(0).toUpperCase() + a.slice(1)).replace(/\((i{1,3}|iv|v)\)/g, (m) => m.toUpperCase());
}
const SUBS = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "-", "−": "-", "–": "-", "—": "-" };
function norm(s) {
  s = String(s).replace(/[₀-₉⁰¹²³⁴-⁹⁺⁻−–—]/g, (c) => SUBS[c] || c).normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
  s = s.replace(/[“”"'’!?.,]+$/g, "").replace(/[“”"’]/g, "").replace(/\s+/g, " ").trim();
  s = s.replace(/^(an?|the|some)\s+/, "").replace(/\s+ions?$/, "");
  return s;
}
const key = (s) => norm(s).replace(/[^a-z0-9+\-=]/g, "");

const QUESTIONS = [];
const QBYID = {};
const GLOBAL_KEYS = new Map(); // key -> Set(qid)
(function parse() {
  let cur = null;
  for (const raw of window.FT_BANK.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line[0] === "@") {
      const m = line.match(/^@(\d+)\s+([SHF]+)\s+(.*)$/);
      cur = { topic: +m[1], tracks: m[2], prompt: m[3], note: "", answers: [] };
      cur.id = "q" + hash(cur.topic + "|" + cur.prompt).toString(36);
      QUESTIONS.push(cur); QBYID[cur.id] = cur; continue;
    }
    if (line[0] === "#") { cur.note = line.slice(1).trim(); continue; }
    const parts = line.split(" ; ");
    let alts = parts[0].trim(), label = null;
    const eq = alts.indexOf(" = ");
    if (eq >= 0) { label = alts.slice(0, eq).trim(); alts = alts.slice(eq + 3).trim(); }
    const list = splitAlts(alts).map((a) => {
      if (a[0] === "~") { try { return { re: new RegExp(a.slice(1), "i") }; } catch (e) { console.warn("bad regex", a); return null; } }
      return { k: key(a), raw: a };
    }).filter(Boolean);
    const firstExact = list.find((x) => x.k);
    cur.answers.push({ alts: list, label: label || prettify(firstExact ? firstExact.raw : "?"), w: +parts[1] || 1, fact: (parts[2] || "").trim() });
  }
  for (const q of QUESTIONS) {
    const sum = q.answers.reduce((s, a) => s + a.w, 0);
    q.answers.forEach((a, i) => {
      a.i = i; a.pct = (a.w / sum) * 100; a.tier = tierForPct(a.pct);
      for (const al of a.alts) if (al.k) { if (!GLOBAL_KEYS.has(al.k)) GLOBAL_KEYS.set(al.k, new Set()); GLOBAL_KEYS.get(al.k).add(q.id); }
    });
  }
})();

function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
    // optimal string alignment distance: a swapped pair of letters counts as one typo
  const m = a.length, n = b.length; const d = Array.from({ length: m + 1 }, (_, i) => { const r = new Array(n + 1).fill(0); r[0] = i; return r; });
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    const cost = a[i - 1] === b[j - 1] ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[m][n];
}
/** Returns the index of the matched answer, or -1. */
function matchAnswer(q, input) {
  const n = norm(input), k = key(input);
  if (!k) return -1;
  for (const a of q.answers) for (const al of a.alts) if (al.k && al.k === k) return a.i;
  for (const a of q.answers) for (const al of a.alts) if (al.re && al.re.test(n)) return a.i;
  const ks = k.replace(/e?s$/, "");
  for (const a of q.answers) for (const al of a.alts) if (al.k && al.k.length > 3 && (al.k === ks || al.k.replace(/e?s$/, "") === ks)) return a.i;
  // fuzzy, but never when the typed word is a real term from another question (propene vs propane)
  if (k.length < 4 || GLOBAL_KEYS.has(k) || /\d/.test(k)) return -1;
  let best = -1, bestD = 9;
  for (const a of q.answers) for (const al of a.alts) {
    if (!al.k || /\d/.test(al.k) || al.k.length < 5) continue;
    const allow = al.k.length >= 8 ? 2 : 1;
    const d = lev(k, al.k);
    if (d <= allow && d < bestD) { bestD = d; best = a.i; }
  }
  return best;
}

function poolFor(track, paper, opts = {}) {
  return QUESTIONS.filter((q) => q.tracks.includes(track) && (paper === "M" || TOPICS[q.topic].paper === +paper) && (!opts.topic || q.topic === opts.topic) && (!opts.minAnswers || q.answers.length >= opts.minAnswers));
}
const TRACK_NAME = { S: "Separate", H: "Combined Higher", F: "Combined Foundation" };
const PAPER_NAME = { 1: "Paper 1", 2: "Paper 2", M: "Mixed" };

// ---------- pixel art ----------
function painter(c, P) { return (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x * P), Math.round(y * P), Math.round(w * P), Math.round(h * P)); }; }
const FLAME_ROWS = [[0, 1], [-1, 2], [-1, 3], [-2, 4], [-2, 5], [-3, 6], [-3, 7], [-3, 7], [-4, 8], [-4, 9], [-4, 9], [-4, 9], [-4, 9], [-3, 7], [-2, 5]];
function drawFlame(r, cx, base, s, col, jitter = 0, rr = Math.random) {
  const rows = FLAME_ROWS.map((row, i) => (jitter && i < 9 && rr() < jitter ? [row[0] + (rr() < 0.5 ? -1 : 0), row[1] + 1] : row));
  const n = rows.length;
  rows.forEach((row, i) => r(cx + row[0] * s, base - (n - i) * s, row[1] * s, s, col.outer));
  const m = rows.slice(5); m.forEach((row, i) => r(cx + (row[0] + 1) * s, base - (m.length - i) * s, Math.max(1, row[1] - 2) * s, s, col.mid));
  const cc = rows.slice(10); cc.forEach((row, i) => r(cx + (row[0] + 2) * s, base - (cc.length - i) * s, Math.max(1, row[1] - 4) * s, s, col.core));
}
function drawBurner(r, cx, top, s = 1) {
  r(cx - 2 * s, top, 4 * s, 16 * s, "#8a93a8"); r(cx - 2 * s, top, s, 16 * s, "#c9d0de"); r(cx + s, top, s, 16 * s, "#5c6377");
  r(cx - 3 * s, top, 6 * s, s, "#c9d0de");
  r(cx - 3 * s, top + 11 * s, 6 * s, 3 * s, "#6b7287"); r(cx - s, top + 12 * s, 2 * s, s, "#141020");
  r(cx + 3 * s, top + 16 * s, 5 * s, 2 * s, "#d4a33b"); r(cx + 8 * s, top + 15 * s, 2 * s, 4 * s, "#ff5a2e");
  r(cx - 6 * s, top + 16 * s, 12 * s, 3 * s, "#4a5066"); r(cx - 6 * s, top + 16 * s, 12 * s, s, "#7b839b");
  r(cx - 7 * s, top + 19 * s, 14 * s, s, "#2b2f3f");
}
function glow(c, x, y, rad, hex, a = 0.45) {
  const g = c.createRadialGradient(x, y, 4, x, y, rad);
  g.addColorStop(0, hexA(hex, a)); g.addColorStop(1, hexA(hex, 0)); c.fillStyle = g; c.fillRect(0, 0, c.canvas.width, c.canvas.height);
}
function hexA(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }

/** Animated Bunsen burner whose flame colour shows the rarity tier. */
class Burner {
  constructor(canvas, P) {
    this.c = canvas.getContext("2d"); this.cv = canvas; this.P = P; this.tier = -1; this.flareUntil = 0; this.sparks = [];
    this.gw = canvas.width / P; this.gh = canvas.height / P;
    this.tick = this.tick.bind(this); this.last = 0; requestAnimationFrame(this.tick);
  }
  setTier(t, flare = true) { this.tier = t; if (flare) { this.flareUntil = performance.now() + 1400; this.sparks = Array.from({ length: 6 + t * 3 }, () => ({ x: this.gw / 2 + (Math.random() - 0.5) * 8, y: this.gh * 0.45, vx: (Math.random() - 0.5) * 1.6, vy: -Math.random() * 1.8 - 0.6, life: 10 + Math.random() * 10 })); } }
  tick(ts) {
    requestAnimationFrame(this.tick);
    if (ts - this.last < 90 || !this.cv.isConnected || this.cv.offsetParent === null) return;
    this.last = ts;
    const { c, P } = this; const r = painter(c, P); c.clearRect(0, 0, this.cv.width, this.cv.height);
    const col = this.tier < 0 ? BLUE : TIERS[this.tier];
    const flaring = ts < this.flareUntil;
    const cx = Math.round(this.gw / 2), top = Math.round(this.gh * 0.58);
    glow(c, cx * P, (top - 12) * P, this.cv.width * (flaring ? 0.6 : 0.45), col.mid || col.color, flaring ? 0.55 : 0.32);
    drawFlame(r, cx, top, flaring ? 2 : this.tier < 0 ? 1 : 2, col, 0.35);
    for (const s of this.sparks) { if (s.life-- <= 0) continue; s.x += s.vx; s.y += s.vy; r(Math.round(s.x), Math.round(s.y), 1, 1, col.core); }
    drawBurner(r, cx, top, 1);
  }
}

function drawBeaker(canvas, liquid, opts = {}) {
  const c = canvas.getContext("2d"); const s = canvas.width / 9; const r = painter(c, s); c.clearRect(0, 0, canvas.width, canvas.height);
  const out = opts.out; const body = out ? "#3a3266" : "#d9e4f2"; const liq = out ? "#2a2550" : liquid;
  r(1, 1, 7, 1, body); r(2, 2, 5, 6, body); r(2, 5, 5, 3, liq);
  r(3, 3, 1, 1, "#141020"); r(5, 3, 1, 1, "#141020");
  if (opts.holder) { r(0, 0, 9, 0.5, "#ffe066"); }
  if (opts.worried) { r(3, 4.5, 3, 0.5, "#141020"); }
}

function drawTube(canvas, heat, opts = {}) {
  const c = canvas.getContext("2d"); const P = canvas.width / 40; const r = painter(c, P);
  c.clearRect(0, 0, canvas.width, canvas.height);
  const cx = 20, top = 38;
  const hot = Math.min(1, heat);
  const liqCol = hot < 0.35 ? "#6ec6ff" : hot < 0.65 ? "#ffa21f" : hot < 0.85 ? "#ff5a2e" : "#e8173d";
  glow(c, cx * P, (top - 2) * P, canvas.width * (0.3 + hot * 0.4), liqCol, 0.25 + hot * 0.35);
  drawFlame(r, cx, top + 1, 1, { outer: "#3159d6", mid: "#6ec6ff", core: "#e0f4ff" }, 0.4);
  drawBurner(r, cx, top + 1, 1);
  // clamp + tube
  r(cx + 2, 9, 12, 1, "#5c6377"); r(cx + 13, 9, 1, 48, "#5c6377"); r(cx + 10, 57, 7, 1, "#4a5066");
  const tx = cx - 2, ty = 4;
  r(tx - 1, ty, 6, 1, "#9fb7d0");
  r(tx, ty + 1, 4, 17, "#cfe9ff"); r(tx + 1, ty + 1, 1, 17, "#ffffff"); r(tx + 1, ty + 18, 2, 1, "#cfe9ff");
  const level = 6 + Math.round(hot * 10);
  r(tx, ty + 18 - level, 4, level, liqCol); r(tx + 1, ty + 18, 2, 1, liqCol);
  r(tx + 1, ty + 18 - level, 1, level, hexA("#ffffff", 0.35));
  const nb = Math.round(hot * 7) + (opts.boil ? 8 : 0);
  for (let i = 0; i < nb; i++) {
    const bx = tx + Math.floor(Math.random() * 4), by = ty + 18 - Math.floor(Math.random() * (level + (opts.boil ? 10 : 3)));
    r(bx, by, 1, 1, by < ty + 18 - level ? hexA(liqCol, 0.9) : "#ffffff");
  }
  if (opts.boil) { for (let i = 0; i < 10; i++) r(tx - 3 + Math.random() * 10, ty - 3 + Math.random() * 20, 1, 1, liqCol); }
}

// ---------- persistent profile ----------
const DEF = { name: "", track: "S", paper: "M", found: {}, daily: {}, days: [], best: -1, pracTimer: false, lives: 3 };
let ME = Object.assign({}, DEF, store.get("ft.v1", {}));
// Names are not remembered between visits: multiplayer asks for one every time.
ME.name = "";
const save = () => { const d = Object.assign({}, ME); delete d.name; store.set("ft.v1", d); };
if (store.get("ft.v1", {}).name) save(); // clear a name saved by an older version
function markFound(qid, idx) { const f = (ME.found[qid] = ME.found[qid] || []); if (!f.includes(idx)) f.push(idx); }
function streak() {
  const days = new Set(ME.days); let d = todayStr(); if (!days.has(d)) d = addDays(d, -1); let n = 0;
  while (days.has(d)) { n++; d = addDays(d, -1); } return n;
}
function mastery(track, topic) {
  const qs = topic ? poolFor(track, "M", { topic }) : poolFor(track, "M");
  let tot = 0, got = 0; for (const q of qs) { tot += q.answers.length; got += (ME.found[q.id] || []).length; }
  return tot ? got / tot : 0;
}

// ---------- screens ----------
let screen = "home";
function show(id) {
  screen = id;
  for (const m of $$("main")) m.classList.toggle("hidden", m.id !== id);
  $("#ticker").classList.toggle("hidden", id !== "home");
  if (id === "home") renderHome();
  window.scrollTo(0, 0);
}
document.addEventListener("click", (e) => { const g = e.target.closest("[data-go]"); if (g) { if (screen === "play") stopTimer(); show(g.dataset.go); } });

function renderTop() {
  $("#streakN").textContent = streak();
  const b = $("#bestR");
  if (ME.best >= 0) { b.textContent = TIERS[ME.best].el; b.style.color = TIERS[ME.best].color; } else { b.textContent = "none yet"; b.style.color = "var(--mute)"; }
  $("#avatar").textContent = ME.name ? ME.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() : "?";
}

function renderHome() {
  renderTop();
  $$("#trackOpts .opt").forEach((b) => b.classList.toggle("on", b.dataset.track === ME.track));
  $$("#paperOpts .opt").forEach((b) => b.classList.toggle("on", b.dataset.paper === ME.paper));
  // daily
  const dkey = todayStr() + "|" + ME.track + "|" + ME.paper;
  const set = dailySet(todayStr(), ME.track, ME.paper);
  const topicNames = [...new Set(set.map((q) => TOPICS[q.topic].short))].slice(0, 3).join(" · ");
  const done = ME.daily[dkey];
  $("#dailyText").innerHTML = done
    ? `Done today: <b style="color:var(--ink)">${done.score} pts</b> ${done.tiers.map((t) => (t < 0 ? "⬛" : TIERS[t].emoji)).join("")}`
    : `7 prompts, 30 seconds each, same for everyone today. Today's mix: <b style="color:var(--ink)">${esc(topicNames)}</b>`;
  $("#dailyBtn").textContent = done ? "SEE RESULT ▶" : "LIGHT IT ▶";
  // week
  const days = new Set(ME.days); const now = new Date(); const dow = (now.getDay() + 6) % 7; let wk = "";
  for (let i = 0; i < 7; i++) { const d = addDays(todayStr(), i - dow); wk += `<i class="${days.has(d) ? "lit" : ""} ${i === dow ? "today" : ""}" title="${d}"></i>`; }
  $("#week").innerHTML = wk;
  // topics
  const tops = TOPICS.filter((t) => t && (ME.track === "S" || !t.separateOnly) && (ME.paper === "M" || t.paper === +ME.paper));
  const ms = tops.map((t) => ({ t, m: mastery(ME.track, t.id) })).sort((a, b) => a.m - b.m);
  const hot = new Set(ms.slice(0, 2).map((x) => x.t.id));
  $("#topicChips").innerHTML = tops.map((t) => `<span class="${hot.has(t.id) ? "hot" : ""}">${esc(t.short)}</span>`).join("");
  const m = Math.round(mastery(ME.track) * 100);
  $("#masteryBar").style.setProperty("--w", m + "%"); $("#masteryPct").textContent = m + "%";
  renderTicker();
}
function renderTicker() {
  const r = rng(hash(todayStr() + ME.track));
  const items = shuffle(poolFor(ME.track, "M"), r).slice(0, 10).map((q) => {
    const a = q.answers.slice().sort((x, y) => x.pct - y.pct)[0];
    return `<span>"${esc(q.prompt)}" → <b style="color:${TIERS[a.tier].color}">${esc(a.label)}</b> (${TIERS[a.tier].name}, ${a.pct < 1 ? "<1" : Math.round(a.pct)}%)</span>`;
  }).join("");
  $("#tickRoll").innerHTML = items + items;
  $(".ticker .lbl").textContent = "RAREST ANSWERS";
}
function tickClock() {
  const now = new Date(); const mid = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  let s = Math.max(0, Math.floor((mid - now) / 1000));
  const h = String(Math.floor(s / 3600)).padStart(2, "0"); s %= 3600;
  $("#dailyTimer").textContent = `NEW IN ${h}:${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
setInterval(tickClock, 1000); tickClock();

$("#trackOpts").addEventListener("click", (e) => { const b = e.target.closest(".opt"); if (!b) return; ME.track = b.dataset.track; save(); renderHome(); });
$("#paperOpts").addEventListener("click", (e) => { const b = e.target.closest(".opt"); if (!b) return; ME.paper = b.dataset.paper; save(); renderHome(); });

// ---------- legend + decorative canvases ----------
(function decor() {
  const T = $("#tiers");
  TIERS.forEach((t) => {
    const d = document.createElement("div"); d.className = "tier";
    const cv = document.createElement("canvas"); cv.width = 72; cv.height = 84; const c = cv.getContext("2d");
    glow(c, 36, 40, 40, t.mid, 0.33);
    drawFlame(painter(c, 3), 12, 24, 1, t); drawBurner(painter(c, 3), 12, 24, 1);
    d.appendChild(cv);
    d.insertAdjacentHTML("beforeend", `<div class="el" style="color:${t.mid}">${t.name.toUpperCase()}</div><div class="pts">${t.el} (${t.sym})<br>${t.pts} pt${t.pts > 1 ? "s" : ""}</div>`);
    T.appendChild(d);
  });
  const hero = new Burner($("#heroBurner"), 6); hero.setTier(4, false);
  let ht = 4; setInterval(() => { if (screen === "home") { ht = (ht + 1) % 5; hero.setTier(ht, true); } }, 3200);
  // potato preview
  const cv = $("#potato"), c = cv.getContext("2d"), s = 5, r = painter(c, s);
  glow(c, 160, 100, 70, "#e8173d", 0.45);
  const cx = 32, cy = 14;
  r(cx - 1, cy + 6, 2, 4, "#e8173d"); r(cx, cy + 5, 1, 1, "#e8173d"); r(cx - 1, cy + 8, 2, 2, "#ffc0cc");
  r(cx - 1, cy + 10, 2, 8, "#8a93a8"); r(cx - 3, cy + 18, 6, 2, "#4a5066");
  r(cx - 1, cy - 6, 3, 11, "#cfe9ff"); r(cx, cy - 6, 1, 11, "#ffffff"); r(cx - 1, cy + 1, 3, 4, "#ff5a2e"); r(cx - 1, cy - 7, 3, 1, "#9fb7d0");
  r(cx + 3, cy - 9, 1, 1, "#ffd2b8"); r(cx - 3, cy - 11, 1, 1, "#ffd2b8"); r(cx + 1, cy - 13, 1, 1, "#ffd2b8");
  const cols = ["#ffa21f", "#c58cff", "#2fe39a", "#e8173d", "#6ec6ff", "#ffe066"], lives = [3, 2, 3, 1, 0, 2];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6, px = Math.round(cx + Math.cos(a) * 24) - 3, py = Math.round(cy + 5 + Math.sin(a) * 12) - 3, out = lives[i] === 0;
    const body = out ? "#3a3266" : "#d9e4f2", liq = out ? "#2a2550" : cols[i];
    r(px, py, 7, 1, body); r(px + 1, py + 1, 5, 6, body); r(px + 1, py + 4, 5, 3, liq); r(px + 2, py + 2, 1, 1, "#141020"); r(px + 4, py + 2, 1, 1, "#141020");
    if (i === 1) r(px - 1, py - 3, 9, 1, "#ffe066");
    for (let h = 0; h < 3; h++) r(px + h * 2 + 1, py + 8, 1, 1, h < lives[i] ? "#e8173d" : "#3a3266");
  }
})();

// ---------- name modal ----------
function askName(then, opts = {}) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:fixed;inset:0;background:rgba(5,4,12,.75);display:grid;place-items:center;z-index:30;padding:16px";
  wrap.innerHTML = `<div class="card" style="max-width:420px;width:100%"><h2>YOUR NAME</h2><p>Shown to other players in Hot Tube.</p>
    <input class="answer" maxlength="16" style="margin-top:12px;font-size:20px" value="${opts.blank ? "" : esc(ME.name)}" placeholder="e.g. Sam">
    <div class="actions" style="margin-top:14px"><button class="btn orange">SAVE</button><button class="btn ghost">CANCEL</button></div></div>`;
  document.body.appendChild(wrap);
  const inp = $("input", wrap); inp.focus(); inp.select();
  const ok = () => { const v = inp.value.trim().slice(0, 16); if (!v) { inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake"); return; } ME.name = v; save(); renderTop(); wrap.remove(); then && then(); };
  $(".btn.orange", wrap).onclick = ok; $(".btn.ghost", wrap).onclick = () => wrap.remove();
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") ok(); if (e.key === "Escape") wrap.remove(); });
}
$("#avatar").onclick = () => askName();

// ---------- daily + practice game ----------
function dailySet(date, track, paper) {
  const r = rng(hash("daily|" + date + "|" + track + "|" + paper));
  const pool = shuffle(poolFor(track, paper).filter((q) => q.answers.length >= 4), r);
  const pick = [], topics = new Set();
  for (const q of pool) { if (pick.length >= 7) break; if (!topics.has(q.topic)) { pick.push(q); topics.add(q.topic); } }
  for (const q of pool) { if (pick.length >= 7) break; if (!pick.includes(q)) pick.push(q); }
  return pick;
}

let G = null;
const playBurner = new Burner($("#playBurner"), 5);
let timerRAF = 0;
function stopTimer() { cancelAnimationFrame(timerRAF); timerRAF = 0; }

function startGame(mode, qs, opts = {}) {
  G = { mode, qs, i: 0, score: 0, results: [], timed: mode === "daily" || !!opts.timed, label: opts.label || "", dkey: opts.dkey, again: opts.again };
  show("play"); nextQuestion(true);
}
function nextQuestion(first) {
  if (!first) G.i++;
  if (G.i >= G.qs.length) return endGame();
  const q = G.qs[G.i];
  G.cur = { q, found: [], locked: false, wrong: 0 };
  playBurner.setTier(-1, false);
  $("#qNum").textContent = `${G.i + 1}/${G.qs.length}`;
  $("#score").textContent = G.score;
  $("#pips").innerHTML = G.qs.map((_, i) => { const res = G.results[i]; const col = res ? (res.tier < 0 ? "#2a2550" : TIERS[res.tier].color) : ""; return `<i class="${i === G.i ? "cur" : ""}" style="${col ? "background:" + col : ""}"></i>`; }).join("");
  const t = TOPICS[q.topic];
  $("#qmeta").innerHTML = `<span>${G.mode === "daily" ? "DAILY ROUND" : "PRACTICE"}</span><span>${esc(t.name.toUpperCase())}</span><span>PAPER ${t.paper}</span><span>${q.answers.length} ANSWERS</span>`;
  $("#prompt").textContent = q.prompt;
  $("#askArea").classList.remove("hidden"); $("#revealArea").classList.add("hidden");
  $("#nextBtn").classList.add("hidden");
  $("#flash").textContent = ""; $("#foundList").innerHTML = "";
  $("#pracActions").classList.toggle("hidden", G.mode === "daily");
  $("#revealBtn").textContent = "REVEAL ANSWERS";
  $("#tbar").classList.toggle("hidden", !G.timed);
  const inp = $("#answer"); inp.value = ""; inp.disabled = false; inp.focus();
  stopTimer();
  if (G.timed) {
    const end = performance.now() + 30000; const bar = $("#tbar i");
    const step = () => {
      const left = end - performance.now();
      bar.style.width = Math.max(0, (left / 30000) * 100) + "%";
      $("#tbar").classList.toggle("low", left < 8000);
      if (left <= 0) { timerRAF = 0; return finishQuestion(true); }
      timerRAF = requestAnimationFrame(step);
    };
    timerRAF = requestAnimationFrame(step);
  }
}
function submitAnswer() {
  if (!G || !G.cur || G.cur.locked) return;
  const inp = $("#answer"); const text = inp.value.trim(); if (!text) return;
  const q = G.cur.q; const idx = matchAnswer(q, text);
  const fl = $("#flash");
  if (idx < 0) {
    G.cur.wrong++; inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake");
    fl.innerHTML = `<span style="color:var(--bad)">"${esc(text)}" isn't on the list. ${G.timed ? "Keep trying!" : "Try another."}</span>`;
    inp.select(); return;
  }
  if (G.cur.found.includes(idx)) { fl.innerHTML = `<span class="mute">You already found ${esc(q.answers[idx].label)}.</span>`; inp.select(); return; }
  const a = q.answers[idx]; const t = TIERS[a.tier];
  G.cur.found.push(idx); markFound(q.id, idx);
  if (a.tier > ME.best) ME.best = a.tier;
  save(); renderTop();
  playBurner.setTier(a.tier, true);
  if (G.mode === "daily") { G.cur.text = text; finishQuestion(false); return; }
  // practice: keep going
  G.score += t.pts; $("#score").textContent = G.score;
  fl.innerHTML = `<span style="color:${t.color}">${esc(a.label)}: ${t.el} · ${t.name} · +${t.pts}</span>`;
  $("#foundList").insertAdjacentHTML("beforeend", `<span class="pill"><i style="background:${t.color}"></i>${esc(a.label)}</span>`);
  inp.value = "";
  $("#revealBtn").textContent = G.cur.found.length === q.answers.length ? "ALL FOUND! NEXT ▶" : "REVEAL ANSWERS";
  if (G.cur.found.length === q.answers.length) finishQuestion(false);
}
function finishQuestion(timeout) {
  if (G.cur.locked) return;
  G.cur.locked = true; G.cur.lockedAt = Date.now(); stopTimer();
  const q = G.cur.q;
  let tier = -1, pts = 0;
  if (G.mode === "daily") {
    if (G.cur.found.length) { const a = q.answers[G.cur.found[0]]; tier = a.tier; pts = TIERS[tier].pts; G.score += pts; }
  } else {
    tier = G.cur.found.length ? Math.max(...G.cur.found.map((i) => q.answers[i].tier)) : -1;
    pts = G.cur.found.reduce((s, i) => s + TIERS[q.answers[i].tier].pts, 0);
  }
  G.results[G.i] = { qid: q.id, found: G.cur.found.slice(), tier, pts };
  $("#score").textContent = G.score;
  $("#answer").disabled = true;
  $("#askArea").classList.add("hidden"); $("#revealArea").classList.remove("hidden");
  // your line
  let you;
  if (G.mode === "daily") {
    if (tier >= 0) { const a = q.answers[G.cur.found[0]], t = TIERS[tier]; you = `<span class="tierbadge" style="background:${t.color};color:${t.ink}">${t.el.toUpperCase()}</span><div class="big" style="color:${t.color}">${esc(a.label)} · ${t.name} · +${t.pts}</div><div class="mute">About ${a.pct < 1 ? "under 1" : Math.round(a.pct)}% of players say this</div>`; }
    else you = `<span class="tierbadge" style="background:#2a2550;color:var(--mute)">NO FLAME</span><div class="big">${timeout ? "Time's up!" : "No answer"} · +0</div>`;
  } else {
    you = G.cur.found.length ? `<div class="big">You found ${G.cur.found.length} of ${q.answers.length} · +${pts}</div>` : `<div class="big">Nothing found this time</div>`;
  }
  $("#youLine").innerHTML = you;
  const sorted = q.answers.slice().sort((x, y) => x.pct - y.pct);
  $("#alist").innerHTML = sorted.map((a) => {
    const t = TIERS[a.tier];
    return `<li class="${G.cur.found.includes(a.i) ? "mine" : ""}"><span class="sw" style="background:${t.color}" title="${t.el} · ${t.name}"></span><span class="nm" style="color:${t.color}">${esc(a.label)}</span><span class="pc">${a.pct < 1 ? "<1" : Math.round(a.pct)}%</span><span class="fc">${esc(a.fact)}</span></li>`;
  }).join("");
  $("#qnote").textContent = q.note || "Rarity is estimated for now. Percentages show how often players are expected to give each answer.";
  const nb = $("#nextBtn"); nb.classList.remove("hidden"); nb.textContent = G.i + 1 >= G.qs.length ? "FINISH ▶" : "NEXT ▶"; nb.focus({ preventScroll: true });
}
function endGame() {
  stopTimer();
  const tiers = G.results.map((r) => r.tier);
  if (G.mode === "daily") {
    ME.daily[G.dkey] = { score: G.score, tiers };
    if (!ME.days.includes(todayStr())) ME.days.push(todayStr());
    ME.days = ME.days.slice(-400); save();
  }
  const d = new Date();
  const dateLabel = d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  $("#sumTitle").textContent = G.mode === "daily" ? "DAILY ROUND COMPLETE" : "PRACTICE COMPLETE";
  $("#sumScore").textContent = G.score + " pts";
  const best = Math.max(-1, ...tiers);
  $("#sumSub").textContent = (best >= 0 ? `Brightest flame: ${TIERS[best].el} (${TIERS[best].name}). ` : "") + (G.mode === "daily" ? `Streak: ${streak()} day${streak() === 1 ? "" : "s"}.` : G.label);
  const share = `Flame Test 🔥 ${G.mode === "daily" ? dateLabel : "Practice"}\n${G.label}\n${tiers.map((t) => (t < 0 ? "⬛" : TIERS[t].emoji)).join("")}  ${G.score} pts`;
  $("#shareBox").textContent = share;
  G.share = share;
  $("#againBtn").textContent = G.mode === "daily" ? "PRACTICE ▶" : "PLAY AGAIN";
  show("summary");
  renderTop();
}
$("#copyBtn").onclick = async () => { try { await navigator.clipboard.writeText(G.share); toast("Copied! Paste it to your friends."); } catch (e) { toast("Couldn't copy. Select the text and copy it."); } };
$("#againBtn").onclick = () => { if (G.mode === "daily") openPicker(); else if (G.again) G.again(); };
$("#submitBtn").onclick = submitAnswer;
$("#answer").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); submitAnswer(); } });
$("#revealBtn").onclick = () => finishQuestion(false);
$("#nextBtn").onclick = () => nextQuestion(false);
$("#quitBtn").onclick = () => { stopTimer(); show("home"); };
document.addEventListener("keydown", (e) => { if (screen === "play" && e.key === "Enter" && G && G.cur && G.cur.locked && document.activeElement.tagName !== "BUTTON" && Date.now() - (G.cur.lockedAt || 0) > 400) { e.preventDefault(); nextQuestion(false); } });

$("#dailyBtn").onclick = () => {
  const dkey = todayStr() + "|" + ME.track + "|" + ME.paper;
  const label = `${TRACK_NAME[ME.track]} · ${PAPER_NAME[ME.paper]}`;
  if (ME.daily[dkey]) {
    const done = ME.daily[dkey];
    G = { mode: "daily", results: done.tiers.map((t) => ({ tier: t })), score: done.score, label, dkey };
    const dateLabel = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    G.share = `Flame Test 🔥 ${dateLabel}\n${label}\n${done.tiers.map((t) => (t < 0 ? "⬛" : TIERS[t].emoji)).join("")}  ${done.score} pts`;
    $("#sumTitle").textContent = "TODAY'S DAILY ROUND"; $("#sumScore").textContent = done.score + " pts";
    $("#sumSub").textContent = "Come back tomorrow for a new set. Try another track or paper, or practise below.";
    $("#shareBox").textContent = G.share; $("#againBtn").textContent = "PRACTICE ▶"; show("summary"); return;
  }
  startGame("daily", dailySet(todayStr(), ME.track, ME.paper), { dkey, label });
};

// practice picker
function openPicker() {
  show("picker");
  $("#pickTrack").textContent = TRACK_NAME[ME.track].toUpperCase();
  $("#pracTimer").checked = !!ME.pracTimer;
  const mk = (label, sub, fn) => { const b = document.createElement("button"); b.className = "tbtn"; b.innerHTML = `<b>${esc(label)}</b><small>${esc(sub)}</small>`; b.onclick = fn; return b; };
  const pb = $("#paperBtns"); pb.innerHTML = "";
  for (const p of ["1", "2", "M"]) {
    const pool = poolFor(ME.track, p);
    pb.appendChild(mk(PAPER_NAME[p] === "Mixed" ? "Both papers" : PAPER_NAME[p], `${pool.length} prompts · 10 at random`, () => startPractice(pool, `${TRACK_NAME[ME.track]} · ${PAPER_NAME[p]}`)));
  }
  const tb = $("#topicBtns"); tb.innerHTML = "";
  for (const t of TOPICS) {
    if (!t) continue;
    const pool = poolFor(ME.track, "M", { topic: t.id });
    if (!pool.length) continue;
    const m = Math.round(mastery(ME.track, t.id) * 100);
    tb.appendChild(mk(t.name, `Paper ${t.paper} · ${pool.length} prompts · ${m}% found`, () => startPractice(pool, `${TRACK_NAME[ME.track]} · ${t.name}`)));
  }
}
function startPractice(pool, label) {
  const again = () => startPractice(pool, label);
  startGame("practice", shuffle(pool).slice(0, 10), { timed: ME.pracTimer, label, again });
}
$("#pracBtn").onclick = openPicker;
$("#pracTimer").onchange = (e) => { ME.pracTimer = e.target.checked; save(); };

// =====================================================================
// HOT TUBE multiplayer
// Host-authoritative: the host's browser runs the game and relays state.
// Transport: see ../shared/net.js. ?net=local tests with several tabs on one computer.
// =====================================================================
const NET_MODE = window.KrillianNet ? KrillianNet.mode(window.FT_PREVIEW) : "none";
const PEER_PREFIX = "flametest-gcse-v1-";
const COLORS = ["#ffa21f", "#c58cff", "#2fe39a", "#e8173d", "#6ec6ff", "#ffe066", "#ff8ad8", "#a3e635"];
const CODE_CHARS = "BCDFGHJKLMNPQRSTVWXZ";
const newCode = () => Array.from({ length: 5 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join("");

// Transport lives in ../shared/net.js (Supabase Realtime, PeerJS, or same-device tabs).
function hostTransport(code, h) { return KrillianNet.host(PEER_PREFIX, code, h, window.FT_PREVIEW); }
function clientTransport(code, h) { return KrillianNet.client(PEER_PREFIX, code, h, window.FT_PREVIEW); }

const HT = { role: null, net: null, myId: null, S: null, host: null, typing: {}, lastEvent: 0, seats: {} };
const tubeCanvas = $("#tube");

// ---- host-side game logic ----
function hostInit(code) {
  const S = { code, phase: "lobby", track: ME.track, paper: ME.paper, lives: ME.lives || 3, players: [], holder: null, qid: null, used: [], round: 0, winner: null, ev: null, evN: 0 };
  HT.S = S;
  HT.host = { fuseEnd: 0, roundStart: 0, fuseLen: 1, recent: [], loop: null, boilTimer: null };
  addPlayer("host", ME.name);
}
function addPlayer(id, name) {
  const S = HT.S;
  if (S.players.find((p) => p.id === id)) return;
  const used = new Set(S.players.map((p) => p.color));
  const color = COLORS.find((c) => !used.has(c)) || COLORS[S.players.length % COLORS.length];
  const late = S.phase !== "lobby";
  S.players.push({ id, name: String(name || "Player").slice(0, 16), color, lives: late ? 0 : S.lives, out: late, pts: 0 });
}
function alive() { return HT.S.players.filter((p) => !p.out); }
function nextAlive(fromId) {
  const ps = HT.S.players; if (!ps.length) return null;
  let i = ps.findIndex((p) => p.id === fromId);
  for (let k = 1; k <= ps.length; k++) { const p = ps[(i + k + ps.length) % ps.length]; if (!p.out) return p.id; }
  return null;
}
function htPool() { return poolFor(HT.S.track, HT.S.paper, { minAnswers: 6 }); }
function pickPrompt() {
  const H = HT.host; const pool = htPool().filter((q) => !H.recent.includes(q.id));
  const q = (pool.length ? pool : htPool())[Math.floor(Math.random() * (pool.length || htPool().length))];
  H.recent.push(q.id); if (H.recent.length > 25) H.recent.shift();
  return q.id;
}
function event(kind, data) { const S = HT.S; S.evN++; S.ev = Object.assign({ kind, n: S.evN }, data); }
function hostBroadcast() { HT.net && HT.net.broadcast({ type: "state", s: HT.S }); renderHT(); }
function hostStart() {
  const S = HT.S;
  if (S.players.length < 2) return;
  S.players.forEach((p) => { p.lives = S.lives; p.out = false; p.pts = 0; });
  S.winner = null; S.round = 0;
  S.holder = S.players[Math.floor(Math.random() * S.players.length)].id;
  hostNewRound();
  clearInterval(HT.host.loop);
  HT.host.loop = setInterval(hostTick, 250);
}
function hostNewRound() {
  const S = HT.S, H = HT.host;
  S.phase = "playing"; S.round++; S.qid = pickPrompt(); S.used = [];
  hostResetFuse();
  event("round", { holder: S.holder });
  hostBroadcast();
}
let lastHeatSent = 0;
// Each holder gets a fresh fuse: it restarts when a round begins and every time
// someone answers correctly, so the centre object cools right back down.
function hostResetFuse() {
  const H = HT.host;
  H.fuseLen = 15000; H.roundStart = Date.now(); H.fuseEnd = H.roundStart + H.fuseLen;
  HT.heat = 0; lastHeatSent = H.roundStart;
  HT.net && HT.net.broadcast({ type: "heat", h: 0 });
}
function hostTick() {
  const S = HT.S, H = HT.host; if (!S || S.phase !== "playing") return;
  const now = Date.now();
  if (now >= H.fuseEnd) return hostBoil();
  if (now - lastHeatSent > 400) {
    lastHeatSent = now;
    const heat = Math.min(0.97, (now - H.roundStart) / H.fuseLen * (0.85 + Math.random() * 0.2));
    HT.heat = heat; HT.net && HT.net.broadcast({ type: "heat", h: heat });
  }
}
function hostBoil() {
  const S = HT.S, H = HT.host;
  const p = S.players.find((x) => x.id === S.holder);
  S.phase = "boil";
  if (p) { p.lives = Math.max(0, p.lives - 1); if (p.lives === 0) p.out = true; }
  event("boil", { id: S.holder });
  HT.heat = 1; hostBroadcast();
  clearTimeout(H.boilTimer);
  H.boilTimer = setTimeout(() => {
    const al = alive();
    if (al.length <= 1) { S.phase = "over"; S.winner = al[0] ? al[0].id : null; clearInterval(H.loop); event("over", { id: S.winner }); hostBroadcast(); return; }
    S.holder = p && !p.out ? nextAlive(p.id) : nextAlive(S.holder);
    hostNewRound();
  }, 3200);
}
function hostHandle(id, msg) {
  const S = HT.S; if (!S) return;
  if (msg.type === "join") { addPlayer(id, msg.name); HT.net.send(id, { type: "welcome", id }); hostBroadcast(); return; }
  if (msg.type === "typing") { if (S.phase === "playing" && id === S.holder) { HT.net && HT.net.broadcast({ type: "typing", id, text: String(msg.text).slice(0, 40) }); showTyping(id, String(msg.text).slice(0, 40)); } return; }
  if (msg.type === "answer") {
    if (S.phase !== "playing" || id !== S.holder) return;
    const q = QBYID[S.qid]; const text = String(msg.text || "").slice(0, 60);
    const idx = matchAnswer(q, text);
    if (idx < 0) { reply(id, { type: "verdict", ok: false, why: "wrong", text }); return; }
    if (S.used.some((u) => u.idx === idx)) { reply(id, { type: "verdict", ok: false, why: "dupe", text: q.answers[idx].label }); return; }
    const a = q.answers[idx]; const p = S.players.find((x) => x.id === id);
    S.used.push({ idx, by: id });
    const gain = TIERS[a.tier].pts; if (p) p.pts = (p.pts || 0) + gain;
    let life = false;
    if (a.tier >= 3 && p && p.lives < S.lives) { p.lives++; life = true; }
    event("pass", { id, idx, tier: a.tier, life, label: a.label, gain });
    S.holder = nextAlive(id);
    hostResetFuse();
    if (S.used.length >= q.answers.length) { S.qid = pickPrompt(); S.used = []; event("swap", { id }); }
    hostBroadcast();
  }
}
function reply(id, msg) { if (id === "host") onClientMsg(msg); else HT.net.send(id, msg); }
function hostLeave(id) {
  const S = HT.S; if (!S) return;
  const i = S.players.findIndex((p) => p.id === id); if (i < 0) return;
  if (S.phase === "lobby") S.players.splice(i, 1);
  else {
    const p = S.players[i]; p.out = true; p.lives = 0;
    if (S.holder === id) S.holder = nextAlive(id);
    if (alive().length <= 1 && S.phase !== "over") { S.phase = "over"; S.winner = alive()[0] ? alive()[0].id : null; clearInterval(HT.host.loop); }
  }
  hostBroadcast();
}

// ---- shared client-side handling ----
function onClientMsg(msg) {
  if (msg.type === "state") { HT.S = msg.s; renderHT(); }
  else if (msg.type === "welcome") { HT.myId = msg.id; }
  else if (msg.type === "heat") { HT.heat = msg.h; }
  else if (msg.type === "typing") showTyping(msg.id, msg.text);
  else if (msg.type === "verdict") {
    const fl = $("#htFlash"); const inp = $("#htAnswer");
    inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake");
    fl.innerHTML = msg.why === "dupe" ? `<span style="color:var(--na)">${esc(msg.text)} was already used!</span>` : `<span style="color:var(--bad)">"${esc(msg.text)}" isn't right. Quick, another!</span>`;
    inp.select();
  } else if (msg.type === "closed") { toast("The host closed the room."); leaveHT(true); }
}
function sendAnswer() {
  const inp = $("#htAnswer"); const text = inp.value.trim(); if (!text || !HT.S || HT.S.holder !== HT.myId) return;
  if (HT.role === "host") hostHandle("host", { type: "answer", text }); else HT.net.send({ type: "answer", text });
}
let typingT = 0;
$("#htAnswer").addEventListener("input", () => {
  const now = Date.now(); if (now - typingT < 120) return; typingT = now;
  const text = $("#htAnswer").value;
  if (HT.role === "host") hostHandle("host", { type: "typing", text }); else if (HT.net) HT.net.send({ type: "typing", text });
});
$("#htAnswer").addEventListener("keydown", (e) => { if (e.key === "Enter") sendAnswer(); });
$("#htGo").onclick = sendAnswer;

function showTyping(id, text) {
  HT.typing[id] = { text, at: Date.now() };
  const seat = HT.seats[id]; if (!seat) return;
  let b = $(".typing", seat); if (!b) { b = document.createElement("div"); b.className = "typing"; seat.appendChild(b); }
  b.textContent = text || "…"; b.style.display = text ? "" : "none";
}

function renderHT() {
  const S = HT.S; if (!S || screen !== "hot") return;
  const me = S.players.find((p) => p.id === HT.myId);
  const isHost = HT.role === "host";
  if (S.phase === "lobby") {
    $("#htLobby").classList.remove("hidden"); $("#htGame").classList.add("hidden");
    $("#roomCode").textContent = S.code;
    $("#lobbyPlayers").innerHTML = S.players.map((p) => `<div><span class="sw" style="background:${p.color}"></span>${esc(p.name)}${p.id === "host" ? ' <span class="mute">(host)</span>' : ""}${p.id === HT.myId ? ' <span class="mute">(you)</span>' : ""}</div>`).join("");
    $$("#htTrack .opt").forEach((b) => { b.classList.toggle("on", b.dataset.track === S.track); b.disabled = !isHost; });
    $$("#htPaper .opt").forEach((b) => { b.classList.toggle("on", b.dataset.paper === S.paper); b.disabled = !isHost; });
    $$("#htLives .opt").forEach((b) => { b.classList.toggle("on", +b.dataset.lives === S.lives); b.disabled = !isHost; });
    $("#settingsText").textContent = isHost ? `${htPool().length} prompts available for this track and paper.` : `The host picks the settings: ${TRACK_NAME[S.track]}, ${PAPER_NAME[S.paper]}, ${S.lives} lives.`;
    $("#startBtn").classList.toggle("hidden", !isHost);
    $("#startBtn").disabled = S.players.length < 2;
    $("#startHint").textContent = isHost ? (S.players.length < 2 ? "Waiting for at least one more player…" : `${S.players.length} players ready`) : "Waiting for the host to start…";
    return;
  }
  $("#htLobby").classList.add("hidden"); $("#htGame").classList.remove("hidden");
  const q = QBYID[S.qid];
  $("#htTopic").textContent = `ROUND ${S.round} · ${TOPICS[q.topic].name.toUpperCase()} · ${q.answers.length - S.used.length} LEFT`;
  $("#htPrompt").textContent = q.prompt;
  $("#htUsed").innerHTML = S.used.map((u) => { const a = q.answers[u.idx]; const t = TIERS[a.tier]; return `<span class="pill"><i style="background:${t.color}"></i>${esc(a.label)}</span>`; }).join("") || '<span class="mute" style="font-size:14px">Nothing yet</span>';
  // seats
  const ring = $("#ring");
  const ids = S.players.map((p) => p.id);
  for (const id in HT.seats) if (!ids.includes(id)) { HT.seats[id].remove(); delete HT.seats[id]; }
  // points gauge scale: the leader fills the bar (at least 10 pts so early bars start small)
  const topPts = Math.max(0, ...S.players.map((p) => p.pts || 0));
  const gaugeMax = Math.max(10, topPts);
  S.players.forEach((p, i) => {
    let seat = HT.seats[p.id];
    if (!seat) { seat = document.createElement("div"); seat.className = "seat"; seat.innerHTML = `<div class="pm" title="Points"><div class="pmbar"><i></i></div><b>0</b></div><canvas width="54" height="54"></canvas><div class="nm"></div><div class="hearts"></div>`; ring.appendChild(seat); HT.seats[p.id] = seat; }
    // the tube is tall, so with an even number of players rotate the ring so nobody sits right above or below it
    const a = -Math.PI / 2 + (S.players.length % 2 ? 0 : Math.PI / S.players.length) + (i * Math.PI * 2) / S.players.length;
    seat.style.left = 50 + Math.cos(a) * 38 + "%"; seat.style.top = 50 + Math.sin(a) * 36 + "%";
    const holder = S.holder === p.id && S.phase !== "over";
    seat.classList.toggle("holder", holder); seat.classList.toggle("out", p.out);
    $(".nm", seat).textContent = p.name + (p.id === HT.myId ? " (you)" : "");
    const pts = p.pts || 0;
    $(".pmbar i", seat).style.width = (pts / gaugeMax) * 100 + "%"; $(".pmbar i", seat).style.background = p.color;
    $(".pm b", seat).textContent = pts; $(".pm", seat).classList.toggle("lead", pts > 0 && pts === topPts);
    $(".hearts", seat).innerHTML = Array.from({ length: S.lives }, (_, k) => `<span style="color:${k < p.lives ? "#e8173d" : "#3a3266"}">♥</span>`).join("");
    drawBeaker($("canvas", seat), p.color, { out: p.out, holder, worried: holder && (HT.heat || 0) > 0.6 });
    if (!holder) { const t = $(".typing", seat); if (t) t.style.display = "none"; }
  });
  // input
  const myTurn = S.phase === "playing" && S.holder === HT.myId;
  const inp = $("#htAnswer");
  const wasDisabled = inp.disabled;
  inp.disabled = !myTurn; $("#htGo").disabled = !myTurn;
  const holderP = S.players.find((p) => p.id === S.holder);
  inp.placeholder = myTurn ? "YOUR TURN! Type an answer" : me && me.out ? "You're out. Watch the others!" : holderP ? `${holderP.name} has the tube…` : "";
  if (myTurn && wasDisabled) { inp.value = ""; inp.focus(); $("#htFlash").textContent = ""; }
  // events
  if (S.ev && S.ev.n !== HT.lastEvent) {
    HT.lastEvent = S.ev.n; const ev = S.ev; const who = (id) => { const p = S.players.find((x) => x.id === id); return p ? (id === HT.myId ? "You" : p.name) : "Someone"; };
    if (ev.kind === "pass") {
      const t = TIERS[ev.tier];
      $("#htFlash").innerHTML = `<span style="color:${t.color}">${esc(who(ev.id))}: ${esc(ev.label)} (${t.name}) · +${ev.gain || t.pts}${ev.life ? " · +1 ♥" : ""}</span>`;
      const ps = HT.seats[ev.id]; if (ps) { const pop = document.createElement("div"); pop.className = "ptpop"; pop.style.color = t.color; pop.textContent = "+" + (ev.gain || t.pts); ps.appendChild(pop); setTimeout(() => pop.remove(), 1200); }
      if (ev.id === HT.myId) inp.value = "";
      if (ev.life) toast(`${who(ev.id)} won a heart back with a ${t.name} answer!`);
    } else if (ev.kind === "boil") {
      ring.classList.remove("boil"); void ring.offsetWidth; ring.classList.add("boil");
      const p = S.players.find((x) => x.id === ev.id);
      $("#htFlash").innerHTML = `<span style="color:var(--li)">💥 It boiled over on ${esc(who(ev.id))}!${p && p.out ? " Out!" : ""}</span>`;
    } else if (ev.kind === "swap") toast("Every answer used! New prompt.");
    else if (ev.kind === "round") { if (S.round > 1) toast(`Round ${S.round}: ${q.prompt}`, 1800); }
  }
  // over
  $("#htOver").classList.toggle("hidden", S.phase !== "over");
  if (S.phase === "over") {
    const w = S.players.find((p) => p.id === S.winner);
    $("#htWinner").textContent = w ? `🏆 ${w.id === HT.myId ? "YOU WIN!" : w.name.toUpperCase() + " WINS!"}` : "GAME OVER";
    const ranked = S.players.slice().sort((x, y) => (y.pts || 0) - (x.pts || 0));
    $("#htPoints").innerHTML = "POINTS: " + ranked.map((p, k) => `${k === 0 && (p.pts || 0) > 0 ? "⭐ " : ""}<span style="color:${p.color}">${esc(p.name)}</span> ${p.pts || 0}`).join(" · ");
    $("#rematchBtn").classList.toggle("hidden", !isHost);
    inp.placeholder = "Game over";
  }
}
// tube animation
setInterval(() => {
  if (screen !== "hot" || !HT.S || HT.S.phase === "lobby") return;
  const S = HT.S;
  const heat = S.phase === "boil" ? 1 : S.phase === "playing" ? HT.heat || 0 : 0;
  drawTube(tubeCanvas, heat, { boil: S.phase === "boil" });
  for (const id in HT.typing) if (Date.now() - HT.typing[id].at > 2500) { const seat = HT.seats[id]; const t = seat && $(".typing", seat); if (t) t.style.display = "none"; }
}, 120);

// ---- lobby controls ----
$("#htTrack").addEventListener("click", (e) => { const b = e.target.closest(".opt"); if (!b || HT.role !== "host" || HT.S.phase !== "lobby") return; HT.S.track = b.dataset.track; hostBroadcast(); });
$("#htPaper").addEventListener("click", (e) => { const b = e.target.closest(".opt"); if (!b || HT.role !== "host" || HT.S.phase !== "lobby") return; HT.S.paper = b.dataset.paper; hostBroadcast(); });
$("#htLives").addEventListener("click", (e) => { const b = e.target.closest(".opt"); if (!b || HT.role !== "host" || HT.S.phase !== "lobby") return; HT.S.lives = +b.dataset.lives; ME.lives = HT.S.lives; save(); hostBroadcast(); });
$("#startBtn").onclick = () => { if (HT.role === "host") hostStart(); };
$("#rematchBtn").onclick = () => { if (HT.role !== "host") return; const S = HT.S; S.phase = "lobby"; S.players.forEach((p) => { p.lives = S.lives; p.out = false; p.pts = 0; }); for (const id in HT.seats) { HT.seats[id].remove(); delete HT.seats[id]; } hostBroadcast(); };
$("#leaveBtn").onclick = () => leaveHT(false);

function resetHTView() {
  for (const id in HT.seats) HT.seats[id].remove();
  HT.seats = {}; HT.typing = {}; HT.lastEvent = 0; HT.heat = 0;
  $("#htFlash").textContent = ""; $("#htAnswer").value = ""; $("#netStatus").textContent = "";
}
function leaveHT(silent) {
  if (HT.host) { clearInterval(HT.host.loop); clearTimeout(HT.host.boilTimer); }
  try { HT.net && HT.net.close(); } catch (e) {}
  HT.net = null; HT.role = null; HT.S = null; HT.host = null; resetHTView();
  show("home");
}
// Multiplayer always asks for a fresh name (empty box) before creating or joining a room.
function createRoom(attempt = 0, named = false) {
  if (NET_MODE === "none") return toast("The multiplayer server didn't load. Check your connection and refresh.", 3500);
  if (!named) return askName(() => createRoom(attempt, true), { blank: true });
  resetHTView();
  const code = newCode();
  HT.role = "host"; HT.myId = "host";
  hostInit(code);
  show("hot"); renderHT();
  $("#netStatus").textContent = "Opening room…";
  HT.net = hostTransport(code, {
    onOpen: () => { $("#netStatus").textContent = NET_MODE === "local" ? "Preview mode: this room only works between tabs on this device. Online rooms with friends work on the full website." : "Room open (" + KrillianNet.label(window.FT_PREVIEW) + "). Friends join from the home screen with this code."; },
    onMsg: (id, msg) => hostHandle(id, msg),
    onLeave: (id) => hostLeave(id),
    onError: (err) => {
      if (err === "taken" && attempt < 3) { HT.net.close(); return createRoom(attempt + 1, true); }
      $("#netStatus").textContent = "Couldn't reach the multiplayer server (" + err + "). Check your connection and try again.";
    },
  });
}
function joinRoom(code, named = false) {
  if (NET_MODE === "none") return toast("The multiplayer server didn't load. Check your connection and refresh.", 3500);
  code = code.toUpperCase().replace(/[^A-Z]/g, "");
  if (code.length !== 5) { const i = $("#joinCode"); i.classList.remove("shake"); void i.offsetWidth; i.classList.add("shake"); toast("Room codes are 5 letters."); return; }
  if (!named) return askName(() => joinRoom(code, true), { blank: true });
  resetHTView();
  HT.role = "client"; HT.S = null;
  show("hot");
  $("#htLobby").classList.remove("hidden"); $("#htGame").classList.add("hidden");
  $("#roomCode").textContent = code; $("#lobbyPlayers").innerHTML = ""; $("#startBtn").classList.add("hidden");
  $("#netStatus").textContent = "Connecting…"; $("#startHint").textContent = "";
  HT.net = clientTransport(code, {
    onOpen: (id) => { HT.myId = id; $("#netStatus").textContent = "Connected."; HT.net.send({ type: "join", name: ME.name }); },
    onMsg: onClientMsg,
    onClose: () => { if (HT.role === "client") { toast("Lost connection to the host."); leaveHT(true); } },
    onError: (err) => {
      const msg = err === "notfound" ? "No room with that code. Check it and try again." : err === "timeout" ? "Couldn't connect. The room may have closed." : "Couldn't reach the multiplayer server (" + err + ").";
      if (HT.role === "client" && !HT.S) { toast(msg, 3500); leaveHT(true); }
    },
  });
}
$("#createBtn").onclick = () => createRoom();
$("#joinBtn").onclick = () => joinRoom($("#joinCode").value);
$("#joinCode").addEventListener("keydown", (e) => { if (e.key === "Enter") joinRoom($("#joinCode").value); });
window.addEventListener("beforeunload", () => { try { HT.net && HT.net.close(); } catch (e) {} });

// deep link: ?room=CODE
const roomParam = new URLSearchParams(location.search).get("room");

// expose for debugging and tests
window.FlameTest = { QUESTIONS, matchAnswer, poolFor, dailySet, TIERS, HT };

show("home");
if (roomParam) setTimeout(() => joinRoom(roomParam), 50);
})();
