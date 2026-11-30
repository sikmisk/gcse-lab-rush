/* Escape Velocity: GCSE AQA Physics quiz game. Built on the Flame Test / Evolution engine. Single file, no build step. */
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
const ROCKET = [".....aa.....", "....awwa....", "....awwa....", "...awccwa...", "...awccwa...", "...awwwwa...", "...awwwwa...", "..aawwwwaa..", ".abaawwaaba.", ".aa.awwa.aa.", ".....ff.....", "....fggf....", ".....ff....."];
const TIERS = [
  { el: "Liftoff", name: "Common", pts: 1, color: "#ff9a3c", dark: "#3a4266", light: "#ffe0a8", ink: "#2a1300", emoji: "🚀", pal: { b: "#ff4d6d", c: "#4fc3ff" }, map: ROCKET },
  { el: "Stratosphere", name: "Uncommon", pts: 2, color: "#4fc3ff", dark: "#1a5f8f", light: "#d9f3ff", ink: "#04263d", emoji: "☁️",
    map: ["............", "....aaa.....", "...accca.aa.", ".aaacccccacca", "accccccccccca", "accccccccccca", ".aaaaaaaaaaa."] },
  { el: "Orbit", name: "Rare", pts: 3, color: "#5b7cff", dark: "#1e2e8a", light: "#c9d4ff", ink: "#0a1240", emoji: "🛰️",
    map: ["bbbb.aa.bbbb", "bcbcawwabcbc", "bbbbawwabbbb", "bcbc.aa.bcbc", "bbbb.dd.bbbb", "......d....."] },
  { el: "Moon", name: "Epic", pts: 5, color: "#d7dcef", dark: "#5a6080", light: "#9aa0bf", ink: "#101633", emoji: "🌕",
    map: ["...aaaaa....", "..abbbbba...", ".abbcbbbba..", "abbbbbbcbba.", "abccbbbbbba.", "abccbbbbbba.", "abbbbbcbbba.", ".abbbbbbba..", "..abbbbba...", "...aaaaa...."] },
  { el: "Deep space", name: "Legendary", pts: 8, color: "#e45cff", dark: "#6a1f80", light: "#f5c2ff", ink: "#2a0533", emoji: "🌌",
    map: ["d.........d.", "....aaaa....", "...abbbba...", "..abbcbbba..", "cccccccccccc", "..abbbbbba..", "...abbbba...", "....aaaa....", ".d........d."] },
];
const IDLE = { color: "#5b7cff", dark: "#2a3a7a", light: "#93a3d6", map: ROCKET };
function tierForPct(p) { return p >= 20 ? 0 : p >= 10 ? 1 : p >= 5 ? 2 : p >= 2 ? 3 : 4; }

// ---------- question bank ----------
const TOPICS = window.PH_TOPICS;
const UPPER = { led: "LED", ldr: "LDR", rcd: "RCD", gpe: "GPE", gps: "GPS", mri: "MRI", cmbr: "CMBR", iss: "ISS", dna: "DNA", co2: "CO₂", pd: "p.d.", ac: "a.c.", dc: "d.c.", uv: "UV", ir: "IR" };
function splitAlts(s) { const out = []; let depth = 0, cur = ""; for (const ch of s) { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "|" && depth === 0) { out.push(cur); cur = ""; } else cur += ch; } out.push(cur); return out.map((x) => x.trim()).filter(Boolean); }
function prettify(a) {
  if (UPPER[a]) return UPPER[a];
  if (/^[a-z]{1,3}\d|\/|^\(/.test(a)) return a.replace(/(\D)3\b/g, "$1³");
  return (a.charAt(0).toUpperCase() + a.slice(1)).replace(/\((i{1,3}|iv|v)\)/g, (m) => m.toUpperCase());
}
const SUBS = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "-", "−": "-", "–": "-", "—": "-" };
const GREEK = { "Ω": "ohm", "ω": "ohm", "α": "alpha", "β": "beta", "γ": "gamma", "λ": "lambda" };
function norm(s) {
  s = String(s).replace(/[Ωωαβγλ]/g, (c) => " " + GREEK[c] + " ").replace(/[₀-₉⁰¹²³⁴-⁹⁺⁻−–—]/g, (c) => SUBS[c] || c).normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
  s = s.replace(/[“”"'’!?.,]+$/g, "").replace(/[“”"’]/g, "").replace(/\s+/g, " ").trim();
  s = s.replace(/^(an?|the|some)\s+/, "").replace(/\s+ions?$/, "");
  return s;
}
const key = (s) => norm(s).replace(/[^a-z0-9+\-=]/g, "");

// Each prompt becomes one view per track it's on. Answers tagged [S] or [SH] only appear on those tracks,
// so rarity percentages are worked out per track and Foundation never sees Higher or Separate-only answers.
const QUESTIONS = [];
const QBYID = {};
const GLOBAL_KEYS = new Map(); // key -> Set(base id)
(function parse() {
  const BASE = []; let cur = null;
  for (const raw of window.PH_BANK.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line[0] === "@") {
      const m = line.match(/^@(\d+)\s+([SHF]+)\s+(.*)$/);
      cur = { topic: +m[1], tracks: m[2], prompt: m[3], note: "", answers: [] };
      cur.base = "q" + hash(cur.topic + "|" + cur.prompt).toString(36);
      BASE.push(cur); continue;
    }
    if (line[0] === "#") { cur.note = line.slice(1).trim(); continue; }
    let body = line, atr = "SHF";
    const tm = body.match(/^\[([SHF]+)\]\s*/);
    if (tm) { atr = tm[1]; body = body.slice(tm[0].length); }
    const parts = body.split(" ; ");
    let alts = parts[0].trim(), label = null;
    const eq = alts.indexOf(" = ");
    if (eq >= 0) { label = alts.slice(0, eq).trim(); alts = alts.slice(eq + 3).trim(); }
    const list = splitAlts(alts).map((a) => {
      if (a[0] === "~") { try { return { re: new RegExp(a.slice(1), "i") }; } catch (e) { console.warn("bad regex", a); return null; } }
      return { k: key(a), raw: a };
    }).filter(Boolean);
    const firstExact = list.find((x) => x.k);
    cur.answers.push({ alts: list, label: label || prettify(firstExact ? firstExact.raw : "?"), w: +parts[1] || 1, fact: (parts[2] || "").trim(), tracks: atr });
  }
  for (const b of BASE) {
    for (const a of b.answers) for (const al of a.alts) if (al.k) { if (!GLOBAL_KEYS.has(al.k)) GLOBAL_KEYS.set(al.k, new Set()); GLOBAL_KEYS.get(al.k).add(b.base); }
    for (const tr of b.tracks) {
      const answers = b.answers.filter((a) => a.tracks.includes(tr)).map((a) => Object.assign({}, a));
      const sum = answers.reduce((s, a) => s + a.w, 0);
      answers.forEach((a, i) => { a.i = i; a.pct = (a.w / sum) * 100; a.tier = tierForPct(a.pct); });
      const hidden = b.answers.filter((a) => !a.tracks.includes(tr)).map((a, i) => Object.assign({}, a, { i }));
      const q = { id: b.base + tr, base: b.base, topic: b.topic, tracks: tr, prompt: b.prompt, note: b.note, answers, hidden: { answers: hidden } };
      QUESTIONS.push(q); QBYID[q.id] = q;
    }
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
/** If the text matches an answer that's only on other tracks (e.g. glucagon on Foundation), returns its label. */
function offTrack(q, text) { if (!q.hidden || !q.hidden.answers.length) return null; const i = matchAnswer(q.hidden, text); return i < 0 ? null : q.hidden.answers[i].label; }
const TRACK_NAME = { S: "Separate", H: "Combined Higher", F: "Combined Foundation" };
const PAPER_NAME = { 1: "Paper 1", 2: "Paper 2", M: "Mixed" };

// ---------- pixel art ----------
function painter(c, P) { return (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x * P), Math.round(y * P), Math.round(w * P), Math.round(h * P)); }; }
function glow(c, x, y, rad, hex, a = 0.45) {
  const g = c.createRadialGradient(x, y, 4, x, y, rad);
  g.addColorStop(0, hexA(hex, a)); g.addColorStop(1, hexA(hex, 0)); c.fillStyle = g; c.fillRect(0, 0, c.canvas.width, c.canvas.height);
}
function hexA(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
/** Draws a sprite map. Letters: a = outline, b = body, c = light, d = white, e = dark, w = hull, f/g = flame, r = red, y = yellow. s = grid units per sprite pixel. */
function sprite(r, map, x, y, s, t) {
  const pal = Object.assign({ a: t.dark, b: t.color, c: t.light, d: "#ffffff", e: "#141020", w: "#e8ecf8", f: "#ff9a3c", g: "#ffe0a8", r: "#ff4d6d", y: "#ffe066" }, t.pal || {});
  map.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const col = pal[row[i]]; if (col) r(x + i * s, y + j * s, s, s, col); } });
}
const ROCKET_T = { dark: "#3a4266", color: "#ff4d6d", light: "#4fc3ff" };
function flame(r, cx, y, size, tick) {
  for (let k = 0; k < size; k++) {
    const w = Math.max(1, Math.round((size - k) * 0.7));
    const jx = ((tick * 7 + k * 13) % 3) - 1;
    r(cx - w / 2 + jx * 0.5, y + k, w, 1, k < size * 0.35 ? "#ffe0a8" : k < size * 0.7 ? "#ff9a3c" : "#ff4d6d");
  }
}

/** The play-screen scene: the higher the rarity, the higher the rocket climbs. Pad, Stratosphere, Orbit, Moon, Deep space. */
const SKY = ["#7a3a1a", "#2a7fc0", "#1a2a7a", "#0e1238", "#3a0f55"];
class Altitude {
  constructor(canvas, P) {
    this.c = canvas.getContext("2d"); this.cv = canvas; this.P = P; this.tier = -1; this.flareUntil = 0; this.sparks = []; this.t = 0;
    this.gw = canvas.width / P; this.gh = canvas.height / P;
    this.stars = Array.from({ length: 70 }, (_, i) => ({ x: (i * 37 + 11) % this.gw, y: (i * 23 + 5) % (this.gh - 6), k: i % 7 }));
    this.tick = this.tick.bind(this); this.last = 0; requestAnimationFrame(this.tick);
  }
  setTier(t, flare = true) { this.tier = t; if (flare) { this.flareUntil = performance.now() + 1400; this.sparks = Array.from({ length: 8 + t * 4 }, () => ({ x: this.gw / 2 + (Math.random() - 0.5) * 10, y: this.gh * 0.45, vx: (Math.random() - 0.5) * 2, vy: -Math.random() * 1.8 - 0.4, life: 10 + Math.random() * 12 })); } }
  tick(ts) {
    requestAnimationFrame(this.tick);
    if (ts - this.last < 90 || !this.cv.isConnected || this.cv.offsetParent === null) return;
    this.last = ts; this.t++;
    const { c, P, gw, gh } = this; const r = painter(c, P); c.clearRect(0, 0, this.cv.width, this.cv.height);
    const tr = this.tier, t = tr < 0 ? IDLE : TIERS[tr];
    const flaring = ts < this.flareUntil;
    // sky
    const g = c.createLinearGradient(0, 0, 0, this.cv.height);
    g.addColorStop(0, "rgba(3,4,15,0)"); g.addColorStop(1, hexA(tr < 0 ? "#1a2350" : SKY[tr], tr < 0 ? 0.5 : 0.6));
    c.fillStyle = g; c.fillRect(0, 0, this.cv.width, this.cv.height);
    const nStars = tr < 0 ? 10 : 8 + tr * 14;
    for (let i = 0; i < nStars && i < this.stars.length; i++) { const s = this.stars[i]; if ((this.t + i) % 11 === 0) continue; r(s.x, s.y, 1, 1, s.k === 0 ? "#e45cff" : s.k < 3 ? "#ffffff" : "#93a3d6"); }
    const cx = gw / 2, base = Math.round(gh * 0.8);
    if (tr === 2) for (let x = 0; x < gw; x++) { const h = Math.round(7 - Math.pow((x - cx) / (gw / 2), 2) * 7); r(x, gh - h - 2, 1, 1, "#4fc3ff"); r(x, gh - h - 1, 1, h + 1, "#1a5f8f"); }
    if (tr === 3) { r(4, 5, 4, 4, "#1a5f8f"); r(5, 5, 2, 2, "#4fc3ff"); r(4, 7, 1, 1, "#3ed38a"); }
    if (tr === 4) { glow(c, this.cv.width * 0.25, this.cv.height * 0.25, this.cv.width * 0.35, "#5b7cff", 0.18); }
    if (tr <= 0) {
      r(0, base, gw, gh - base, "#141d4a"); r(0, base, gw, 1, "#2a3a7a");
      const tx = cx + 10; r(tx, base - 24, 1, 24, "#2a3a7a"); r(tx + 3, base - 24, 1, 24, "#2a3a7a");
      for (let y = base - 22; y < base; y += 4) r(tx + 1, y, 2, 1, "#2a3a7a");
    }
    glow(c, cx * P, (base - 14) * P, this.cv.width * (flaring ? 0.62 : 0.45), t.color, flaring ? 0.55 : tr < 0 ? 0.16 : 0.3);
    if (tr <= 0) {
      // the rocket itself: on the pad, or lifting off
      const s = 2, w = ROCKET.length && ROCKET[0].length * s, h = (ROCKET.length - 3) * s;
      const lift = tr < 0 ? 0 : flaring ? Math.round((1 - (this.flareUntil - ts) / 1400) * 14) : 14;
      const shake = tr === 0 ? ((this.t % 2) ? 0.5 : -0.5) : 0;
      const top = base - h - lift;
      sprite(r, ROCKET.slice(0, -3), cx - w / 2 + shake, top, s, ROCKET_T);
      if (tr === 0) { flame(r, cx, top + h, 8 + (this.t % 3), this.t); for (let k = 0; k < 6; k++) r(cx - 8 + ((this.t * 5 + k * 7) % 16), base - 1 - (k % 2), 2, 1, hexA("#d7dcef", 0.5)); }
    } else {
      const s = flaring ? 3 : 2.5;
      const w = t.map[0].length * s, h = t.map.length * s;
      const bob = Math.round(Math.sin(this.t / 3));
      sprite(r, t.map, cx - w / 2, base - 10 - h + bob, s, t);
      // a small rocket flying past
      const a = this.t / 6, rx = cx + Math.cos(a) * (gw * 0.36), ry = base - 14 + Math.sin(a) * 8 - 18;
      const front = Math.sin(a) > 0;
      if (front || tr !== 4) { sprite(r, ROCKET.slice(0, -3), rx - 6, ry, 1, ROCKET_T); flame(r, rx, ry + 10, 3 + (this.t % 2), this.t); }
    }
    for (const sp of this.sparks) { if (sp.life-- <= 0) continue; sp.x += sp.vx; sp.y += sp.vy; r(Math.round(sp.x), Math.round(sp.y), 1, 1, t.light); }
  }
}

/** Home screen hero: a rocket climbing away from a planet. */
class Launch {
  constructor(canvas, P) {
    this.c = canvas.getContext("2d"); this.cv = canvas; this.P = P; this.t = 0; this.tick = this.tick.bind(this); this.last = 0;
    this.gw = canvas.width / P; this.gh = canvas.height / P;
    this.stars = Array.from({ length: 60 }, (_, i) => ({ x: (i * 97) % this.gw, y: (i * 53) % (this.gh - 12), k: i % 7, big: i % 5 === 0 }));
    this.shoot = null; requestAnimationFrame(this.tick);
  }
  tick(ts) {
    requestAnimationFrame(this.tick);
    if (ts - this.last < 110 || !this.cv.isConnected || this.cv.offsetParent === null) return;
    this.last = ts; this.t++;
    const { c, P, gw, gh } = this; const r = painter(c, P);
    c.clearRect(0, 0, this.cv.width, this.cv.height);
    this.stars.forEach((s, i) => { if ((this.t + i * 3) % 17 < 2) return; r(s.x, s.y, s.big ? 1 : 0.5, s.big ? 1 : 0.5, s.k === 0 ? "#e45cff" : s.k % 3 ? "#93a3d6" : "#ffffff"); });
    if (!this.shoot && Math.random() < 0.03) this.shoot = { x: Math.random() * gw * 0.6, y: Math.random() * 15, n: 0 };
    if (this.shoot) { const s = this.shoot; for (let k = 0; k < 4; k++) r(s.x + s.n * 2 - k, s.y + s.n - k * 0.5, 1, 0.5, hexA("#ffffff", 1 - k * 0.25)); if (++s.n > 10) this.shoot = null; }
    const cx = gw / 2;
    // planet
    for (let x = 0; x < gw; x++) { const h = Math.round(6 - Math.pow((x - cx) / cx, 2) * 6); r(x, gh - h - 4, 1, 1, "#4fc3ff"); r(x, gh - h - 3, 1, h + 3, "#1a5f8f"); }
    glow(c, cx * P, 22 * P, this.cv.width * 0.42, "#4fc3ff", 0.28);
    const bob = Math.round(Math.sin(this.t / 4) * 1);
    const s = 2, w = 12 * s, top = 8 + bob, h = 10 * s;
    // exhaust trail down to the planet
    for (let y = top + h + 6; y < gh - 6; y += 3) {
      const k = (y - top - h) / (gh - top - h), wob = ((this.t + y) % 3) - 1;
      glow(c, (cx + wob * 0.5) * P, y * P, (3 - k * 2 + 1) * P * 2, "#ff9a3c", 0.18 * (1 - k));
      r(cx - (2 - k * 1.5) + wob * 0.3, y, (4 - k * 3), 1.5, k < 0.3 ? "#ffe0a8" : "#ff9a3c");
    }
    glow(c, cx * P, (top + h) * P, 10 * P, "#ff9a3c", 0.45);
    sprite(r, ROCKET.slice(0, -3), cx - w / 2, top, s, ROCKET_T);
    flame(r, cx, top + h, 7 + (this.t % 3), this.t);
  }
}

const PLAYER_MAP = [".aaaaa.", "abbbbba", "abeeeba", "abeceba", "abbbbba", ".a...a."];
function drawPlayer(canvas, color, opts = {}) {
  const c = canvas.getContext("2d"); const s = canvas.width / 9; const r = painter(c, s); c.clearRect(0, 0, canvas.width, canvas.height);
  const t = opts.out ? { dark: "#2a2a44", color: "#2a2a44", light: "#1a1a2e", pal: { e: "#1a1a2e" } } : { dark: "#d9e4f2", color, light: "#5b7cff" };
  sprite(r, PLAYER_MAP, 1, 2, 1, t);
  if (opts.holder) r(0, 0, 9, 0.5, "#ffe066");
  if (opts.worried) { r(3, 4, 1, 1, "#ff4d6d"); r(5, 4, 1, 1, "#ff4d6d"); }
}

/** The unstable nucleus in Half-Life. heat 0..1: it jitters harder and glows hotter. On decay an alpha particle flies out with gamma rays. */
const NUCLEONS = (() => {
  const d = 3.6, pts = [[0, 0]];
  for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; pts.push([Math.cos(a) * d, Math.sin(a) * d]); }
  for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; pts.push([Math.cos(a) * 2 * d, Math.sin(a) * 2 * d]); const b = a + Math.PI / 6; pts.push([Math.cos(b) * Math.sqrt(3) * d, Math.sin(b) * Math.sqrt(3) * d]); }
  const out = pts.map(([x, y], i) => ({ x, y, p: (i * 7) % 3 !== 0 }));
  // the 4 nucleons furthest towards the top right become the alpha particle
  const order = out.map((n, i) => [n.x - n.y, i]).sort((a, b) => b[0] - a[0]).slice(0, 4).map((x) => x[1]);
  out.forEach((n, i) => { n.alpha = order.includes(i); });
  out.filter((n) => n.alpha).forEach((n, j) => { n.p = j % 2 === 0; });
  return out.sort((a, b) => a.y - b.y);
})();
function drawNucleus(canvas, heat, opts = {}) {
  const c = canvas.getContext("2d"); const G = 44; const P = canvas.width / G; const r = painter(c, P);
  c.clearRect(0, 0, canvas.width, canvas.height);
  const h = Math.min(1, heat), decayed = !!opts.split, age = opts.age || 0;
  const col = decayed ? "#ffe066" : h < 0.35 ? "#5b7cff" : h < 0.6 ? "#e45cff" : h < 0.85 ? "#ff9a3c" : "#ff4d6d";
  glow(c, canvas.width / 2, canvas.height / 2, canvas.width * (0.3 + h * 0.25), col, 0.2 + h * 0.35);
  const cx = G / 2, cy = G / 2, jit = decayed ? 0.25 : 0.1 + h * h * 1.6;
  const ball = (x, y, n) => {
    const fill = n.p ? "#ff4d6d" : "#b8c0dc", edge = n.p ? "#7a1f2f" : "#5a6080";
    const X = Math.round(x), Y = Math.round(y);
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const q = i * i + j * j; if (q > 5) continue; r(X + i, Y + j, 1, 1, q >= 4 ? edge : fill); }
    r(X - 1, Y - 1, 1, 1, hexA("#ffffff", 0.7));
  };
  const fly = decayed ? Math.min(30, 3 + age / 28) : 0;
  for (const n of NUCLEONS) {
    if (n.alpha && decayed) continue;
    ball(cx + n.x + (Math.random() - 0.5) * 2 * jit, cy + n.y + (Math.random() - 0.5) * 2 * jit, n);
  }
  if (decayed) {
    // alpha particle (2 protons + 2 neutrons) shooting off to the top right
    for (const n of NUCLEONS) if (n.alpha) ball(cx + n.x + fly * 0.72, cy + n.y - fly * 0.72, n);
    // gamma rays: zigzags in three directions
    if (age < 1400 && Math.floor(age / 120) % 2 === 0) {
      [[-1, 0.3], [-0.3, 1], [0.8, 0.8]].forEach(([dx, dy]) => {
        for (let k = 0; k < 14; k++) { const z = k % 2 ? 0.8 : -0.8; r(cx + dx * (9 + k) + dy * z, cy + dy * (9 + k) - dx * z, 1, 1, k % 3 ? "#ffe066" : "#ffffff"); }
      });
    }
  } else if (h > 0.7) {
    const n = Math.floor((h - 0.7) * 20);
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, d = 11 + Math.random() * 8; r(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1, 1, i % 2 ? "#ffe066" : "#ff4d6d"); }
  }
}

// ---------- Geiger counter sound ----------
let AC = null, NOISE = null;
function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  if (AC.state === "suspended") AC.resume();
  if (!NOISE) { const len = Math.ceil(AC.sampleRate * 0.004); NOISE = AC.createBuffer(1, len, AC.sampleRate); const d = NOISE.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2); }
  return AC;
}
function geigerClick(vol = 0.5, when = 0) {
  if (!ME.sound || !AC || AC.state !== "running") return;
  const src = AC.createBufferSource(); src.buffer = NOISE; const g = AC.createGain(); g.gain.value = vol;
  src.connect(g); g.connect(AC.destination); src.start(AC.currentTime + when);
}
function decaySound() {
  if (!ME.sound || !AC || AC.state !== "running") return;
  for (let i = 0; i < 40; i++) geigerClick(0.6, Math.random() * 0.7);
  const o = AC.createOscillator(), g = AC.createGain(); const n = AC.currentTime;
  o.type = "square"; o.frequency.setValueAtTime(140, n); o.frequency.exponentialRampToValueAtTime(35, n + 0.5);
  g.gain.setValueAtTime(0.18, n); g.gain.exponentialRampToValueAtTime(0.001, n + 0.6);
  o.connect(g); g.connect(AC.destination); o.start(n); o.stop(n + 0.65);
}

// ---------- persistent profile ----------
const DEF = { name: "", track: "S", paper: "M", found: {}, daily: {}, days: [], best: -1, pracTimer: false, lives: 3, sound: true };
let ME = Object.assign({}, DEF, store.get("esc.v1", {}));
// Names are not remembered between visits: multiplayer asks for one every time.
ME.name = "";
const save = () => { const d = Object.assign({}, ME); delete d.name; store.set("esc.v1", d); };
if (store.get("esc.v1", {}).name) save(); // clear a name saved by an older version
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
  $("#dailyBtn").textContent = done ? "SEE RESULT ▶" : "LAUNCH ▶";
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
    glow(c, 36, 42, 40, t.color, 0.33);
    const w = t.map[0].length, h = t.map.length;
    sprite(painter(c, 5), t.map, (72 / 5 - w) / 2, (84 / 5 - h) / 2, 1, t);
    d.appendChild(cv);
    d.insertAdjacentHTML("beforeend", `<div class="el" style="color:${t.color}">${t.name.toUpperCase()}</div><div class="pts">${t.el}<br>${t.pts} pt${t.pts > 1 ? "s" : ""}</div>`);
    T.appendChild(d);
  });
  new Launch($("#hero"), 6);
  // Half-Life preview: an unstable nucleus surrounded by players
  const cv = $("#potato"), c = cv.getContext("2d"), s = 5, r = painter(c, s);
  glow(c, 160, 100, 80, "#ff4d6d", 0.4);
  const cx = 32, cy = 14;
  sprite(r, ["..rgr..", ".grgrg.", "rgrgrgr", "grgrgrg", "rgrgrgr", ".grgrg.", "..rgr.."], cx - 3, cy + 2, 1, { dark: "#000", color: "#000", light: "#000", pal: { g: "#b8c0dc" } });
  [[-3, -2], [3, -2], [-2, -1], [2, -1], [-4, 0], [4, 0]].forEach(([x, y]) => r(cx + x, cy + y, 1, 1, "#ffe066"));
  const cols = ["#ff9a3c", "#4fc3ff", "#5b7cff", "#e45cff", "#d7dcef", "#ffe066"], lives = [3, 2, 3, 1, 0, 2];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6, px = Math.round(cx + Math.cos(a) * 24) - 3, py = Math.round(cy + 5 + Math.sin(a) * 12) - 3, out = lives[i] === 0;
    sprite(r, PLAYER_MAP, px, py, 1, out ? { dark: "#2a2a44", color: "#2a2a44", light: "#1a1a2e", pal: { e: "#1a1a2e" } } : { dark: "#d9e4f2", color: cols[i], light: "#5b7cff" });
    if (i === 1) r(px - 1, py - 3, 9, 1, "#ffe066");
    for (let h = 0; h < 3; h++) r(px + h * 2 + 1, py + 8, 1, 1, h < lives[i] ? "#ff4d6d" : "#3a3266");
  }
})();

// ---------- name modal ----------
function askName(then, opts = {}) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:fixed;inset:0;background:rgba(5,4,12,.75);display:grid;place-items:center;z-index:30;padding:16px";
  wrap.innerHTML = `<div class="card" style="max-width:420px;width:100%"><h2>YOUR NAME</h2><p>Shown to other players in Half-Life.</p>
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
const playBurner = new Altitude($("#playBurner"), 5);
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
  $("#pips").innerHTML = G.qs.map((_, i) => { const res = G.results[i]; const col = res ? (res.tier < 0 ? "#1a2350" : TIERS[res.tier].color) : ""; return `<i class="${i === G.i ? "cur" : ""}" style="${col ? "background:" + col : ""}"></i>`; }).join("");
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
    const off = offTrack(q, text);
    fl.innerHTML = off ? `<span style="color:var(--k)">${esc(off)} is right, but it's not on the ${esc(TRACK_NAME[q.tracks])} spec, so it doesn't count here. Try another.</span>`
      : `<span style="color:var(--bad)">"${esc(text)}" isn't on the list. ${G.timed ? "Keep trying!" : "Try another."}</span>`;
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
    else you = `<span class="tierbadge" style="background:#1a2350;color:var(--mute)">NO LIFTOFF</span><div class="big">${timeout ? "Time's up!" : "No answer"} · +0</div>`;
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
  $("#sumSub").textContent = (best >= 0 ? `Highest altitude: ${TIERS[best].el} (${TIERS[best].name}). ` : "") + (G.mode === "daily" ? `Streak: ${streak()} day${streak() === 1 ? "" : "s"}.` : G.label);
  const share = `Escape Velocity 🚀 ${G.mode === "daily" ? dateLabel : "Practice"}\n${G.label}\n${tiers.map((t) => (t < 0 ? "⬛" : TIERS[t].emoji)).join("")}  ${G.score} pts`;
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
    G.share = `Escape Velocity 🚀 ${dateLabel}\n${label}\n${done.tiers.map((t) => (t < 0 ? "⬛" : TIERS[t].emoji)).join("")}  ${done.score} pts`;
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
// HALF-LIFE multiplayer (hot-potato survival)
// Host-authoritative: the host's browser runs the game and relays state.
// Transport: see ../shared/net.js. ?net=local tests with several tabs on one computer.
// =====================================================================
const NET_MODE = window.KrillianNet ? KrillianNet.mode(window.PH_PREVIEW) : "none";
const PEER_PREFIX = "escape-velocity-gcse-v1-";
const COLORS = ["#ff9a3c", "#4fc3ff", "#e45cff", "#ffe066", "#5b7cff", "#3ed38a", "#ff4d6d", "#d7dcef"];
const CODE_CHARS = "BCDFGHJKLMNPQRSTVWXZ";
const newCode = () => Array.from({ length: 5 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join("");

// Transport lives in ../shared/net.js (Supabase Realtime, PeerJS, or same-device tabs).
function hostTransport(code, h) { return KrillianNet.host(PEER_PREFIX, code, h, window.PH_PREVIEW); }
function clientTransport(code, h) { return KrillianNet.client(PEER_PREFIX, code, h, window.PH_PREVIEW); }

const HT = { role: null, net: null, myId: null, S: null, host: null, typing: {}, lastEvent: 0, seats: {} };
const tubeCanvas = $("#nucleus");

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
    if (idx < 0) { const off = offTrack(q, text); reply(id, { type: "verdict", ok: false, why: off ? "track" : "wrong", text: off || text }); return; }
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
    fl.innerHTML = msg.why === "dupe" ? `<span style="color:var(--na)">${esc(msg.text)} was already used!</span>` : msg.why === "track" ? `<span style="color:var(--k)">${esc(msg.text)} isn't on this track's spec. Quick, another!</span>` : `<span style="color:var(--bad)">"${esc(msg.text)}" isn't right. Quick, another!</span>`;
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
    const a = -Math.PI / 2 + (i * Math.PI * 2) / S.players.length;
    seat.style.left = 50 + Math.cos(a) * 38 + "%"; seat.style.top = 50 + Math.sin(a) * 36 + "%";
    const holder = S.holder === p.id && S.phase !== "over";
    seat.classList.toggle("holder", holder); seat.classList.toggle("out", p.out);
    $(".nm", seat).textContent = p.name + (p.id === HT.myId ? " (you)" : "");
    const pts = p.pts || 0;
    $(".pmbar i", seat).style.width = (pts / gaugeMax) * 100 + "%"; $(".pmbar i", seat).style.background = p.color;
    $(".pm b", seat).textContent = pts; $(".pm", seat).classList.toggle("lead", pts > 0 && pts === topPts);
    $(".hearts", seat).innerHTML = Array.from({ length: S.lives }, (_, k) => `<span style="color:${k < p.lives ? "#ff4d6d" : "#3a3266"}">♥</span>`).join("");
    drawPlayer($("canvas", seat), p.color, { out: p.out, holder, worried: holder && (HT.heat || 0) > 0.6 });
    if (!holder) { const t = $(".typing", seat); if (t) t.style.display = "none"; }
  });
  // input
  const myTurn = S.phase === "playing" && S.holder === HT.myId;
  const inp = $("#htAnswer");
  const wasDisabled = inp.disabled;
  inp.disabled = !myTurn; $("#htGo").disabled = !myTurn;
  const holderP = S.players.find((p) => p.id === S.holder);
  inp.placeholder = myTurn ? "YOUR TURN! Type an answer" : me && me.out ? "You're out. Watch the others!" : holderP ? `${holderP.name} has the nucleus…` : "";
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
      ring.classList.remove("boil"); void ring.offsetWidth; ring.classList.add("boil"); HT.boilAt = performance.now(); decaySound();
      const p = S.players.find((x) => x.id === ev.id);
      $("#htFlash").innerHTML = `<span style="color:var(--na)">☢ It decayed on ${ev.id === HT.myId ? "you" : esc(who(ev.id))}!${p && p.out ? " Out!" : ""}</span>`;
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
// dividing cell animation
setInterval(() => {
  if (screen !== "hot" || !HT.S || HT.S.phase === "lobby") return;
  const S = HT.S;
  const heat = S.phase === "boil" ? 1 : S.phase === "playing" ? HT.heat || 0 : 0;
  drawNucleus(tubeCanvas, heat, { split: S.phase === "boil", age: performance.now() - (HT.boilAt || 0) });
  for (const id in HT.typing) if (Date.now() - HT.typing[id].at > 2500) { const seat = HT.seats[id]; const t = seat && $(".typing", seat); if (t) t.style.display = "none"; }
}, 120);

// Geiger counter: clicks faster as the nucleus gets closer to decaying. Background radiation ticks slowly otherwise.
let cpsN = 0, cpsShown = 0;
setInterval(() => {
  if (screen !== "hot" || !HT.S) return;
  const S = HT.S;
  const rate = S.phase === "playing" ? 0.8 + Math.pow(HT.heat || 0, 2.2) * 30 : S.phase === "boil" ? 0 : 0.4;
  if (Math.random() < rate * 0.03) { cpsN++; geigerClick(); }
}, 30);
setInterval(() => {
  if (screen !== "hot" || !HT.S) return;
  cpsShown = Math.round(cpsShown * 0.4 + cpsN * 0.6); cpsN = 0;
  const el = $("#cps"); if (el) el.textContent = HT.S.phase === "boil" ? "☢ DECAY!" : `☢ ${cpsShown} counts/s`;
}, 1000);
function renderSound() { $("#soundBtn").textContent = ME.sound ? "🔊 SOUND ON" : "🔇 SOUND OFF"; }
$("#soundBtn").onclick = () => { ME.sound = !ME.sound; save(); if (ME.sound) audio(); renderSound(); };
renderSound();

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
  audio();
  if (NET_MODE === "none") return toast("The multiplayer server didn't load. Check your connection and refresh.", 3500);
  if (!named) return askName(() => createRoom(attempt, true), { blank: true });
  resetHTView();
  const code = newCode();
  HT.role = "host"; HT.myId = "host";
  hostInit(code);
  show("hot"); renderHT();
  $("#netStatus").textContent = "Opening room…";
  HT.net = hostTransport(code, {
    onOpen: () => { $("#netStatus").textContent = NET_MODE === "local" ? "Preview mode: this room only works between tabs on this device. Online rooms with friends work on the full website." : "Room open (" + KrillianNet.label(window.PH_PREVIEW) + "). Friends join from the home screen with this code."; },
    onMsg: (id, msg) => hostHandle(id, msg),
    onLeave: (id) => hostLeave(id),
    onError: (err) => {
      if (err === "taken" && attempt < 3) { HT.net.close(); return createRoom(attempt + 1, true); }
      $("#netStatus").textContent = "Couldn't reach the multiplayer server (" + err + "). Check your connection and try again.";
    },
  });
}
function joinRoom(code, named = false) {
  audio();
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
window.EscapeVelocity = { QUESTIONS, matchAnswer, poolFor, dailySet, TIERS, HT };

show("home");
if (roomParam) setTimeout(() => joinRoom(roomParam), 50);
})();
