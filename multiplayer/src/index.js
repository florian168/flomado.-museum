// flomado. museum – Multiplayer-Relay
// Ein Durable Object verwaltet alle Räume: max. 10 Spieler pro Museum, danach wird ein neues geöffnet.
// Der Server speichert nichts und kennt keine Namen: Er leitet nur die Positionsdaten
// jedes Spielers an die anderen im selben Raum weiter (keine IP-Adressen, keine Logs).
const MAX = 10, MAX_LEN = 200, MIN_GAP = 40; // ms zwischen Nachrichten pro Spieler
// Private Besucherliste: nur mit dem geheimen Schlüssel abrufbar (hier steht nur seine SHA-256-Prüfsumme)
const STATS_HASH = "72912b5f59ca8ca6cc49fda21bd9d8c95bde1f380bef39e47c792f162380e1d9";
const DEVS = ["phone", "tablet", "computer"], MODES = ["online", "offline"];
// Gemeinsamer Slot-Jackpot für alle Lobbys: Start 1000 $, jeder Dreh (5 $) legt 1 $ drauf, 777 gewinnt alles; danach startet er bei 0 $
const JP_SEED = 5000, JP_BONUS = 5000, JP_VER = 3, JP_ADD = 2, JP_SPIN_GAP = 2000, JP_HIT_WINDOW = 10000, JP_HIT_GAP = 60000;
async function sha256(t) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export class Lobby {
  constructor(state) { this.state = state; this.lastMsg = new Map(); this.jpSpin = new Map(); this.jpHit = new Map(); }

  jp(add) {
    const sql = this.state.storage.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS jp(k INTEGER PRIMARY KEY, v INTEGER)");
    sql.exec("INSERT OR IGNORE INTO jp VALUES(1,?)", JP_SEED);
    // einmalig: laufenden Jackpot auf den Bonus-Startwert setzen (k=3 = Versionsmerker)
    const ver = sql.exec("SELECT v FROM jp WHERE k=3").toArray();
    if (!ver.length || ver[0].v < JP_VER) { sql.exec("UPDATE jp SET v=? WHERE k=1", JP_BONUS); sql.exec("INSERT OR REPLACE INTO jp VALUES(3,?)", JP_VER); }
    if (add === "reset") { sql.exec("UPDATE jp SET v=? WHERE k=1", JP_BONUS);/* neuer Jackpot startet mit 5000 $ Bonus */ sql.exec("INSERT OR REPLACE INTO jp VALUES(2,?)", Date.now()); }
    else if (add) sql.exec("UPDATE jp SET v=v+? WHERE k=1", add);
    return sql.exec("SELECT v FROM jp WHERE k=1").one().v;
  }

  // Zeitpunkt des letzten Jackpot-Gewinns (ms, 0 = noch nie)
  jpTime() { const r = this.state.storage.sql.exec("SELECT v FROM jp WHERE k=2").toArray(); return r.length ? r[0].v : 0; }

  // Jackpot-Nachrichten: "J|s" = ein Dreh, "J|h" = 777 getroffen. Antworten: "J|v|Betrag" an alle, "J|w|Betrag" an den Gewinner, "J|x|Betrag" an alle anderen
  jackpot(ws, a, msg) {
    const now = Date.now();
    if (msg === "J|s") {
      if (now - (this.jpSpin.get(a.id) || 0) < JP_SPIN_GAP) return;
      this.jpSpin.set(a.id, now);
      this.all("J|v|" + this.jp(JP_ADD));
    } else if (msg === "J|h") {
      // nur nach einem eigenen Dreh kurz davor, höchstens einmal pro Minute
      if (now - (this.jpSpin.get(a.id) || 0) > JP_HIT_WINDOW || now - (this.jpHit.get(a.id) || 0) < JP_HIT_GAP) return;
      this.jpHit.set(a.id, now);
      const won = this.jp(0); this.jp("reset");
      try { ws.send("J|w|" + won); } catch (e) {}
      for (const o of this.state.getWebSockets()) if (o !== ws) { try { o.send("J|x|" + won); } catch (e) {} }
      this.all("J|v|" + this.jp(0)); this.all("J|t|" + this.jpTime());
    }
  }

  all(text) { for (const o of this.state.getWebSockets()) { try { o.send(text); } catch (e) {} } }

  // Besucherzähler: jedes Gerät zählt nur einmal (zufällige Geräte-ID aus dem Browser, keine IP-Adressen)
  visits(id) {
    const sql = this.state.storage.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS v(id TEXT PRIMARY KEY)");
    sql.exec("CREATE TABLE IF NOT EXISTS c(k INTEGER PRIMARY KEY, n INTEGER)");
    sql.exec("INSERT OR IGNORE INTO c VALUES(1,0)");
    // Einmaliger Reset zum Launch: 06.12.2026 17:00 Uhr (Berlin) = 16:00 UTC
    sql.exec("INSERT OR IGNORE INTO c VALUES(2,0)");
    if (Date.now() >= Date.UTC(2026, 11, 6, 16, 0, 0) && sql.exec("SELECT n FROM c WHERE k=2").one().n === 0) {
      sql.exec("DELETE FROM v"); sql.exec("UPDATE c SET n=0 WHERE k=1"); sql.exec("UPDATE c SET n=1 WHERE k=2");
    }
    if (id) {
      const cur = sql.exec("INSERT OR IGNORE INTO v VALUES(?)", id); cur.toArray();
      if (cur.rowsWritten > 0) sql.exec("UPDATE c SET n=n+1 WHERE k=1");
    }
    return sql.exec("SELECT n FROM c WHERE k=1").one().n;
  }

  // Besuch protokollieren: Startzeit, letzte Meldung (für die Dauer), Gerätetyp, online/offline – keine IP, kein Name
  session(id, sid, dev, mode) {
    const sql = this.state.storage.sql, now = Date.now();
    sql.exec("CREATE TABLE IF NOT EXISTS sess(sid TEXT PRIMARY KEY, id TEXT, start INTEGER, last INTEGER, dev TEXT, mode TEXT)");
    sql.exec(`INSERT INTO sess VALUES(?,?,?,?,?,?) ON CONFLICT(sid) DO UPDATE SET last=excluded.last,
      mode=CASE WHEN instr(sess.mode, excluded.mode)>0 THEN sess.mode ELSE sess.mode||' + '||excluded.mode END`, sid, id, now, now, dev, mode);
  }

  statsPage() {
    const sql = this.state.storage.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS sess(sid TEXT PRIMARY KEY, id TEXT, start INTEGER, last INTEGER, dev TEXT, mode TEXT)");
    const n = this.visits(""), rows = sql.exec("SELECT * FROM sess ORDER BY start DESC LIMIT 1000").toArray();
    const firsts = sql.exec("SELECT id, MIN(start) AS f FROM sess GROUP BY id ORDER BY f").toArray(), nr = new Map(firsts.map((r, i) => [r.id, i + 1]));
    const fmt = new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
    const dur = ms => { const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return s < 60 ? "< 1 min" : (h ? h + " h " : "") + m + " min"; };
    const icon = { phone: "📱 Handy", tablet: "📲 Tablet", computer: "💻 Computer" };
    const firstOf = new Map(firsts.map(r => [r.id, r.f]));
    const tr = rows.map(r => `<tr><td>${esc(fmt.format(r.start))}</td><td>#${nr.get(r.id)}${firstOf.get(r.id) === r.start ? ' <span class="new">neu</span>' : ""}</td><td>${icon[r.dev] || esc(r.dev)}</td><td>${esc(r.mode)}</td><td>${dur(r.last - r.start)}</td></tr>`).join("");
    const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>flomado. museum – Besucher</title>
<style>body{font:15px/1.45 -apple-system,Inter,Segoe UI,sans-serif;background:#0e0f13;color:#eee;margin:0;padding:24px}h1{font-size:20px;margin:0 0 4px}p{color:#9a9aa2;margin:0 0 18px}
table{border-collapse:collapse;width:100%;max-width:760px}th,td{text-align:left;padding:9px 10px;border-bottom:1px solid #24252c;white-space:nowrap}th{color:#9a9aa2;font-weight:600;font-size:13px}.new{background:#ff3b2a;color:#fff;border-radius:6px;padding:1px 6px;font-size:11px;margin-left:4px}.box{overflow-x:auto}</style></head>
<body><h1>flomado. museum – Besucher</h1><p>${n} Besucher seit dem Launch · ${firsts.length} davon mit Uhrzeit (Aufzeichnung seit 07.12.2026) · ${rows.length} Besuche · Zeiten in deutscher Zeit · Dauer auf ca. 30 Sek. genau</p>
<div class="box"><table><tr><th>Ankunft</th><th>Besucher</th><th>Gerät</th><th>Lobby</th><th>Dauer</th></tr>${tr || '<tr><td colspan="5">Noch keine Besuche aufgezeichnet.</td></tr>'}</table></div></body></html>`;
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
  }

  async fetch(req) {
    const url = new URL(req.url);
    if (url.searchParams.has("time")) return new Response(JSON.stringify({ t: Date.now() }), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
    if (url.searchParams.has("stats")) {
      if (await sha256(url.searchParams.get("stats") || "") !== STATS_HASH) return new Response("not found", { status: 404 });
      return this.statsPage();
    }
    if (url.searchParams.has("visit") || url.searchParams.has("count")) {
      const id = url.searchParams.get("visit") || "", ok = /^[a-z0-9]{12,32}$/.test(id);
      const n = this.visits(ok ? id : "");
      const sid = url.searchParams.get("s") || "", dev = url.searchParams.get("d") || "", mode = url.searchParams.get("m") || "";
      if (ok && /^[a-z0-9]{8,24}$/.test(sid) && DEVS.includes(dev) && MODES.includes(mode)) this.session(id, sid, dev, mode);
      return new Response(JSON.stringify({ n }), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
    }
    if (req.headers.get("Upgrade") !== "websocket") return new Response("flomado. museum multiplayer", { status: 200 });
    let room = 1;
    while (this.state.getWebSockets("r" + room).length >= MAX) room++;
    const [client, server] = Object.values(new WebSocketPair());
    const id = crypto.randomUUID().slice(0, 8);
    this.state.acceptWebSocket(server, ["r" + room]);
    server.serializeAttachment({ id, room });
    server.send("W|" + id + "|" + room);
    try { server.send("J|v|" + this.jp(0)); server.send("J|t|" + this.jpTime()); } catch (e) {}
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws, msg) {
    if (typeof msg !== "string" || msg.length > MAX_LEN) return;
    const a = ws.deserializeAttachment(); if (!a) return;
    if (msg.startsWith("J|")) return this.jackpot(ws, a, msg);
    const now = Date.now(), last = this.lastMsg.get(a.id) || 0;
    if (now - last < MIN_GAP) return;
    this.lastMsg.set(a.id, now);
    this.broadcast(ws, a.room, "S|" + a.id + "|" + msg);
  }

  webSocketClose(ws, code) { this.leave(ws); try { ws.close(code === 1005 ? 1000 : code, "bye"); } catch (e) {} }
  webSocketError(ws) { this.leave(ws); }

  leave(ws) {
    const a = ws.deserializeAttachment(); if (!a) return;
    this.lastMsg.delete(a.id); this.jpSpin.delete(a.id); this.jpHit.delete(a.id);
    this.broadcast(ws, a.room, "L|" + a.id);
  }

  broadcast(from, room, text) {
    for (const o of this.state.getWebSockets("r" + room)) if (o !== from) { try { o.send(text); } catch (e) {} }
  }
}

export default {
  async fetch(req, env) {
    return env.LOBBY.get(env.LOBBY.idFromName("main")).fetch(req);
  }
};
