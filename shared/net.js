// =====================================================================
// GCSE Lab Rush: shared multiplayer transport for all three games.
//
// Every game is host-authoritative: the host's browser runs the game and
// relays state. This file only moves messages between the host and the
// other players. It picks one of three transports:
//
//   "supabase" : Supabase Realtime (Broadcast + Presence). Used when
//                shared/config.js has a URL and key. Works on almost
//                any network, including most school Wi-Fi.
//   "peer"     : PeerJS (WebRTC, free public broker). Used when Supabase
//                isn't set up, or if Supabase can't be reached.
//   "local"    : BroadcastChannel, between tabs on ONE device. Used in
//                previews, or forced with ?net=local for testing.
//
// Force a transport for testing with ?net=supabase | peer | local.
// =====================================================================
(function () {
  const CFG = window.KRILLIAN_CONFIG || {};
  const SUPABASE_SDK = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
  const hasSupabase = () => !!(CFG.supabaseUrl && CFG.supabaseAnonKey);

  function mode(preview) {
    const forced = new URLSearchParams(location.search).get("net");
    if (forced === "local" || forced === "peer" || forced === "supabase") return forced;
    if (preview || window.KRILLIAN_PREVIEW) return "local";
    if (hasSupabase()) return "supabase";
    if (window.Peer) return "peer";
    return "none";
  }
  const MODE_LABEL = { supabase: "online server", peer: "peer-to-peer", local: "this device only", none: "offline" };

  // ---------------- local (BroadcastChannel) ----------------
  function localHost(name, h) {
    const bc = new BroadcastChannel(name);
    bc.onmessage = (e) => { const d = e.data; if (d.to !== "host") return; if (d.t === "bye") h.onLeave(d.from); else h.onMsg(d.from, d.msg); };
    setTimeout(h.onOpen, 0);
    return {
      send: (id, msg) => bc.postMessage({ to: id, from: "host", msg }),
      broadcast: (msg) => bc.postMessage({ to: "*", from: "host", msg }),
      close: () => { bc.postMessage({ to: "*", from: "host", msg: { type: "closed" } }); bc.close(); },
    };
  }
  function localClient(name, h) {
    const id = "p" + Math.random().toString(36).slice(2, 9);
    const bc = new BroadcastChannel(name);
    bc.onmessage = (e) => { const d = e.data; if (d.to === id || d.to === "*") h.onMsg(d.msg); };
    setTimeout(() => h.onOpen(id), 0);
    return { id, send: (msg) => bc.postMessage({ to: "host", from: id, msg }), close: () => { bc.postMessage({ to: "host", from: id, t: "bye" }); bc.close(); } };
  }

  // ---------------- peer (PeerJS) ----------------
  function peerHost(name, h) {
    const peer = new Peer(name); const conns = {};
    peer.on("open", h.onOpen);
    peer.on("error", (e) => h.onError(e.type === "unavailable-id" ? "taken" : e.type || "error"));
    peer.on("connection", (c) => {
      c.on("open", () => { conns[c.peer] = c; });
      c.on("data", (d) => h.onMsg(c.peer, d));
      c.on("close", () => { delete conns[c.peer]; h.onLeave(c.peer); });
    });
    return {
      send: (id, msg) => { const c = conns[id]; if (c && c.open) c.send(msg); },
      broadcast: (msg) => { for (const id in conns) if (conns[id].open) conns[id].send(msg); },
      close: () => { try { for (const id in conns) conns[id].send({ type: "closed" }); } catch (e) {} setTimeout(() => peer.destroy(), 200); },
    };
  }
  function peerClient(name, h) {
    const peer = new Peer(); let conn = null; let opened = false;
    peer.on("open", (myId) => {
      conn = peer.connect(name, { reliable: true });
      conn.on("open", () => { opened = true; h.onOpen(myId); });
      conn.on("data", (d) => h.onMsg(d));
      conn.on("close", () => h.onClose());
    });
    peer.on("error", (e) => h.onError(e.type === "peer-unavailable" ? "notfound" : e.type || "error"));
    setTimeout(() => { if (!opened) h.onError("timeout"); }, 12000);
    return { send: (msg) => { if (conn && conn.open) conn.send(msg); }, close: () => { try { conn && conn.close(); } catch (e) {} setTimeout(() => peer.destroy(), 200); } };
  }

  // ---------------- supabase (Realtime Broadcast + Presence) ----------------
  let sdkPromise = null, sbClient = null;
  function loadSupabase() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    if (!sdkPromise) sdkPromise = new Promise((res, rej) => {
      const s = document.createElement("script"); s.src = SUPABASE_SDK; s.async = true;
      s.onload = () => res(); s.onerror = () => { sdkPromise = null; rej(new Error("sdk")); };
      document.head.appendChild(s);
    });
    return sdkPromise;
  }
  function sb() {
    if (!sbClient) sbClient = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      realtime: { params: { eventsPerSecond: 30 } },
    });
    return sbClient;
  }
  // Fast-changing messages (fuse heat, live typing) are thinned out so a game
  // uses fewer of the free plan's monthly Realtime messages. The latest value
  // is always delivered.
  const THROTTLE = { heat: 700, typing: 200 };
  function throttled(rawSend) {
    const last = {}, pending = {}, timers = {};
    return (payload) => {
      const type = payload.msg && payload.msg.type; const gap = THROTTLE[type];
      if (!gap) return rawSend(payload);
      const key = type + ">" + payload.to; const now = Date.now(); const wait = (last[key] || 0) + gap - now;
      if (wait <= 0) { last[key] = now; return rawSend(payload); }
      pending[key] = payload;
      if (!timers[key]) timers[key] = setTimeout(() => { timers[key] = null; last[key] = Date.now(); rawSend(pending[key]); }, wait);
    };
  }
  function supaChannel(name, key) {
    return sb().channel("krillian:" + name, { config: { broadcast: { self: false, ack: false }, presence: { key } } });
  }

  function supaHost(name, h, fallback) {
    let ch = null, open = false, closed = false, inner = null;
    const rawSend = (payload) => { if (ch && open) ch.send({ type: "broadcast", event: "m", payload }); };
    const out = throttled(rawSend);
    const fail = (why) => {
      if (open || closed) return;
      if (ch) { try { sb().removeChannel(ch); } catch (e) {} ch = null; }
      if (fallback) { console.warn("[Lab Rush] Supabase unavailable (" + why + "), falling back to peer-to-peer."); inner = fallback(); }
      else h.onError(why);
    };
    loadSupabase().then(() => {
      if (closed) return;
      ch = supaChannel(name, "host");
      let checked = false;
      const claim = async () => {
        if (checked || closed) return; checked = true;
        if (ch.presenceState().host) { h.onError("taken"); return; }
        try { await ch.track({ role: "host", t: Date.now() }); } catch (e) {}
        open = true; h.onOpen();
      };
      ch.on("broadcast", { event: "m" }, ({ payload: d }) => {
        if (!d || d.to !== "host") return;
        if (d.t === "bye") h.onLeave(d.from); else h.onMsg(d.from, d.msg);
      });
      ch.on("presence", { event: "sync" }, () => claim());
      ch.on("presence", { event: "leave" }, ({ key }) => { if (open && key !== "host") h.onLeave(key); });
      ch.subscribe((status) => {
        if (status === "SUBSCRIBED") setTimeout(claim, 1500);
        else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") fail(status === "TIMED_OUT" ? "timeout" : "error");
      });
      setTimeout(() => { if (!open && !closed && !inner && !checked) fail("timeout"); }, 9000);
    }).catch(() => fail("sdk"));
    return {
      send: (id, msg) => inner ? inner.send(id, msg) : out({ to: id, from: "host", msg }),
      broadcast: (msg) => inner ? inner.broadcast(msg) : out({ to: "*", from: "host", msg }),
      close: () => {
        if (inner) return inner.close();
        rawSend({ to: "*", from: "host", msg: { type: "closed" } });
        closed = true; const c = ch; open = false;
        setTimeout(() => { try { c && sb().removeChannel(c); } catch (e) {} }, 250);
      },
    };
  }

  function supaClient(name, h, fallback) {
    const id = "p" + Math.random().toString(36).slice(2, 10);
    let ch = null, open = false, closed = false, inner = null;
    const rawSend = (payload) => { if (ch) ch.send({ type: "broadcast", event: "m", payload }); };
    const out = throttled(rawSend);
    const fail = (why) => {
      if (open || closed) return;
      if (ch) { try { sb().removeChannel(ch); } catch (e) {} ch = null; }
      if (fallback && why !== "notfound") { console.warn("[Lab Rush] Supabase unavailable (" + why + "), falling back to peer-to-peer."); inner = fallback(); }
      else h.onError(why);
    };
    loadSupabase().then(() => {
      if (closed) return;
      ch = supaChannel(name, id);
      let subscribed = false;
      const ready = () => { if (!open && !closed && ch.presenceState().host) { open = true; h.onOpen(id); } };
      ch.on("broadcast", { event: "m" }, ({ payload: d }) => { if (d && (d.to === id || d.to === "*")) h.onMsg(d.msg); });
      ch.on("presence", { event: "sync" }, ready);
      ch.on("presence", { event: "leave" }, ({ key }) => { if (key === "host" && open && !closed) { open = false; h.onClose(); } });
      ch.subscribe(async (status) => {
        if (status === "SUBSCRIBED") { subscribed = true; try { await ch.track({ role: "player" }); } catch (e) {} ready(); }
        else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") fail(status === "TIMED_OUT" ? "timeout" : "error");
      });
      setTimeout(() => { if (!open && !closed && !inner) fail(subscribed ? "notfound" : "timeout"); }, 9000);
    }).catch(() => fail("sdk"));
    return {
      get id() { return inner ? inner.id : id; },
      send: (msg) => inner ? inner.send(msg) : out({ to: "host", from: id, msg }),
      close: () => {
        if (inner) return inner.close();
        rawSend({ to: "host", from: id, t: "bye" });
        closed = true; const c = ch; open = false;
        setTimeout(() => { try { c && sb().removeChannel(c); } catch (e) {} }, 250);
      },
    };
  }

  // ---------------- public API ----------------
  // prefix: a per-game string, e.g. "flametest-gcse-v1-"; code: 5-letter room code.
  function host(prefix, code, h, preview) {
    const name = prefix + code, m = mode(preview);
    if (m === "local") return localHost(name, h);
    if (m === "supabase") return supaHost(name, h, window.Peer ? () => peerHost(name, h) : null);
    return peerHost(name, h);
  }
  function client(prefix, code, h, preview) {
    const name = prefix + code, m = mode(preview);
    if (m === "local") return localClient(name, h);
    if (m === "supabase") return supaClient(name, h, window.Peer ? () => peerClient(name, h) : null);
    return peerClient(name, h);
  }

  window.KrillianNet = { mode, host, client, label: (preview) => MODE_LABEL[mode(preview)] };

  // Share the player's name between the three games (same website = same storage).
  window.KrillianName = function () {
    for (const k of ["ft.v1", "ev.v1", "esc.v1"]) {
      try { const v = JSON.parse(localStorage.getItem(k) || "{}"); if (v && v.name) return v.name; } catch (e) {}
    }
    return "";
  };
})();
