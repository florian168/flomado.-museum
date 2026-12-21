// flomado. museum – Multiplayer-Relay
// Ein Durable Object verwaltet alle Räume: max. 10 Spieler pro Museum, danach wird ein neues geöffnet.
// Der Server speichert nichts und kennt keine Namen: Er leitet nur die Positionsdaten
// jedes Spielers an die anderen im selben Raum weiter (keine IP-Adressen, keine Logs).
const MAX = 10, MAX_LEN = 200, MIN_GAP = 40; // ms zwischen Nachrichten pro Spieler
// Private Besucherliste: nur mit dem geheimen Schlüssel abrufbar (hier steht nur seine SHA-256-Prüfsumme)
const STATS_HASH = "72912b5f59ca8ca6cc49fda21bd9d8c95bde1f380bef39e47c792f162380e1d9";
const DEVS = ["phone", "tablet", "computer"], MODES = ["online", "offline"];
// Zweites Spiel im selben Zähler: "A Quiet Apartment" (Sniper). Eigene Tabellen, zählt nicht im Museum mit.
const GAME_SRC = ["web", "artifact"];
// Kurze Ländernamen in der Statistik (olympische Kürzel, z. B. GER, USA); sonst der zweistellige Code
const IOC = { DE: "GER", US: "USA", AT: "AUT", CH: "SUI", GB: "GBR", FR: "FRA", NL: "NED", BE: "BEL", LU: "LUX", IT: "ITA", ES: "ESP", PT: "POR", IE: "IRL",
  DK: "DEN", SE: "SWE", NO: "NOR", FI: "FIN", IS: "ISL", PL: "POL", CZ: "CZE", SK: "SVK", HU: "HUN", SI: "SLO", HR: "CRO", RS: "SRB", BA: "BIH", RO: "ROU",
  BG: "BUL", GR: "GRE", TR: "TUR", UA: "UKR", RU: "RUS", LT: "LTU", LV: "LAT", EE: "EST", CA: "CAN", MX: "MEX", BR: "BRA", AR: "ARG", CL: "CHI", CO: "COL",
  PE: "PER", AU: "AUS", NZ: "NZL", JP: "JPN", KR: "KOR", CN: "CHN", TW: "TPE", HK: "HKG", IN: "IND", ID: "INA", PH: "PHI", VN: "VIE", TH: "THA", MY: "MAS",
  SG: "SGP", ZA: "RSA", EG: "EGY", MA: "MAR", NG: "NGR", IL: "ISR", AE: "UAE", SA: "KSA", PK: "PAK", BD: "BAN" };
// Betriebssystem + Browser grob aus dem User-Agent (nur diese festen Namen werden gespeichert, nie der ganze Text)
function platform(ua) {
  ua = ua || "";
  const os = /iPhone|iPod/.test(ua) ? "iOS" : /iPad/.test(ua) ? "iPadOS" : /Android/.test(ua) ? "Android" : /CrOS/.test(ua) ? "ChromeOS"
    : /Windows/.test(ua) ? "Windows" : /Mac OS X|Macintosh/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "?";
  const br = /Edg\//.test(ua) ? "Edge" : /OPR\/|Opera/.test(ua) ? "Opera" : /SamsungBrowser/.test(ua) ? "Samsung" : /Firefox|FxiOS/.test(ua) ? "Firefox"
    : /Chrome|CriOS/.test(ua) ? "Chrome" : /Safari/.test(ua) ? "Safari" : "?";
  return { os, br };
}
const CORS = { "access-control-allow-origin": "*" };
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

  // Sniper-Spiel: Besuch protokollieren – Gerät, System/Browser, Land (nur Ländercode), Quelle, Dauer, gespielte Missionen. Keine IP, kein Name.
  gameSession(id, sid, dev, src, plat, country, played, won, full) {
    const sql = this.state.storage.sql, now = Date.now();
    this.gameTable();
    sql.exec(`INSERT INTO gsess(sid,id,start,last,dev,os,br,cc,src,played,won,full) VALUES(?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(sid) DO UPDATE SET last=excluded.last,
      played=MAX(gsess.played, excluded.played), won=MAX(gsess.won, excluded.won), full=COALESCE(excluded.full, gsess.full)`, sid, id, now, now, dev, plat.os, plat.br, country, src, played, won, full);
  }

  // Tabelle anlegen; Spalte "full" (0 kostenlos, 1 früher Spieler, 2 gekauft) nachrüsten, ältere Besuche bleiben leer
  gameTable() {
    const sql = this.state.storage.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS gsess(sid TEXT PRIMARY KEY, id TEXT, start INTEGER, last INTEGER, dev TEXT, os TEXT, br TEXT, cc TEXT, src TEXT, played INTEGER, won INTEGER)");
    if (!sql.exec("PRAGMA table_info(gsess)").toArray().some(c => c.name === "full")) sql.exec("ALTER TABLE gsess ADD COLUMN full INTEGER");
    // Einmaliger Neustart der Liste (21.12.2026): alte Besuche wandern ins Archiv gsess_old, ihre Summen bleiben oben sichtbar
    if (!sql.exec("SELECT name FROM sqlite_master WHERE type='table' AND name='gsess_old'").toArray().length) {
      sql.exec("CREATE TABLE gsess_old AS SELECT * FROM gsess"); sql.exec("DELETE FROM gsess");
    }
  }

  gameStats(key) {
    const sql = this.state.storage.sql;
    this.gameTable();
    const rows = sql.exec("SELECT * FROM gsess ORDER BY start DESC LIMIT 1000").toArray();
    const firsts = sql.exec("SELECT id, MIN(start) AS f FROM gsess GROUP BY id ORDER BY f").toArray(), nr = new Map(firsts.map((r, i) => [r.id, i + 1]));
    const firstOf = new Map(firsts.map(r => [r.id, r.f]));
    const tot = sql.exec("SELECT COALESCE(SUM(last-start),0) AS t FROM gsess").one().t;
    // Stand pro Spieler: der zuletzt gemeldete (kostenlos / early / gekauft)
    const state = new Map(sql.exec("SELECT id, full FROM gsess WHERE full IS NOT NULL ORDER BY last").toArray().map(r => [r.id, r.full]));
    const badge = f => f == null ? "" : ` <span class="tag f${f}">${["free", "early", "bought"][f] || ""}</span>`;
    const flag = cc => /^[A-Z]{2}$/.test(cc) ? String.fromCodePoint(...[...cc].map(c => 127397 + c.charCodeAt(0))) + " " + (IOC[cc] || cc) : "?";
    const tr = rows.map(r => `<tr><td>${esc(this.fmt.format(r.start))}</td><td>#${nr.get(r.id)}${firstOf.get(r.id) === r.start ? ' <span class="new">neu</span>' : ""}${badge(state.get(r.id))}</td><td>${this.icon[r.dev] || esc(r.dev)}</td><td>${flag(r.cc)}</td><td>${r.played ? r.played + (r.won ? " (" + r.won + " ✓)" : "") : "–"}</td><td>${this.dur(r.last - r.start)}</td></tr>`).join("");
    const old = sql.exec("SELECT COUNT(DISTINCT id) AS p, COUNT(*) AS v, COALESCE(SUM(last-start),0) AS t FROM gsess_old").one();
    const p = `Seit 21.12.2026: ${firsts.length} Spieler · ${rows.length} Besuche · ${this.dur(tot)} Spielzeit<br>Davor (15.–21.12.2026): ${old.p} Spieler · ${old.v} Besuche · ${this.dur(old.t)} Spielzeit<br>Zeiten in deutscher Zeit · Dauer auf ca. 30 Sek. genau`;
    const table = `<tr><th>Ankunft</th><th>Spieler</th><th>Gerät</th><th>Land</th><th>Missionen</th><th>Dauer</th></tr>${tr || '<tr><td colspan="6">Noch keine Besuche aufgezeichnet.</td></tr>'}`;
    return this.statsHtml("sniper", key, "A Quiet Apartment – Spieler", p, table);
  }

  get fmt() { return new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }); }
  get icon() { return { phone: "📱 Handy", tablet: "📲 Tablet", computer: "💻 Computer" }; }
  dur(ms) { const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return s < 60 ? "&lt; 1 min" : (h ? h + " h " : "") + m + " min"; }

  // Gemeinsamer Rahmen: Auswahl Museum / Sniper oben, Sniper-Überschrift gelb
  statsHtml(view, key, title, sub, table) {
    const k = encodeURIComponent(key);
    const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<style>body{font:15px/1.45 -apple-system,Inter,Segoe UI,sans-serif;background:#0e0f13;color:#eee;margin:0;padding:24px}h1{font-size:20px;margin:0 0 4px}h1.sniper{color:#ffd23f}p{color:#9a9aa2;margin:0 0 18px}
table{border-collapse:collapse;width:100%;max-width:1040px}th,td{text-align:left;padding:9px 10px;border-bottom:1px solid #24252c;white-space:nowrap}th{color:#9a9aa2;font-weight:600;font-size:13px}.new{background:#ff3b2a;color:#fff;border-radius:6px;padding:1px 6px;font-size:11px;margin-left:4px}.tag{border-radius:6px;padding:1px 6px;font-size:11px;font-weight:600;margin-left:4px;color:#111}.f0{background:#ff8a1f}.f1{background:#ffd23f}.f2{background:#2ecc71}.box{overflow-x:auto}
.pick{margin:0 0 16px}select{font:600 15px -apple-system,Inter,Segoe UI,sans-serif;background:#1b1c22;color:#eee;border:1px solid #33343c;border-radius:10px;padding:8px 34px 8px 12px;appearance:none;-webkit-appearance:none;background-image:linear-gradient(45deg,transparent 50%,#9a9aa2 50%),linear-gradient(135deg,#9a9aa2 50%,transparent 50%);background-position:calc(100% - 17px) 55%,calc(100% - 12px) 55%;background-size:5px 5px;background-repeat:no-repeat;cursor:pointer}</style></head>
<body><div class="pick"><select aria-label="Seite wählen" onchange="location.href='?stats=${k}'+(this.value==='sniper'?'&amp;v=sniper':'')"><option value="museum"${view === "museum" ? " selected" : ""}>flomado. museum</option><option value="sniper"${view === "sniper" ? " selected" : ""}>A Quiet Apartment (Sniper)</option></select></div>
<h1 class="${view}">${esc(title)}</h1><p>${sub}</p>
<div class="box"><table>${table}</table></div></body></html>`;
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
  }

  statsPage(key) {
    const sql = this.state.storage.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS sess(sid TEXT PRIMARY KEY, id TEXT, start INTEGER, last INTEGER, dev TEXT, mode TEXT)");
    const n = this.visits(""), rows = sql.exec("SELECT * FROM sess ORDER BY start DESC LIMIT 1000").toArray();
    const firsts = sql.exec("SELECT id, MIN(start) AS f FROM sess GROUP BY id ORDER BY f").toArray(), nr = new Map(firsts.map((r, i) => [r.id, i + 1]));
    const fmt = new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
    const dur = ms => { const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return s < 60 ? "&lt; 1 min" : (h ? h + " h " : "") + m + " min"; };
    const icon = { phone: "📱 Handy", tablet: "📲 Tablet", computer: "💻 Computer" };
    const firstOf = new Map(firsts.map(r => [r.id, r.f]));
    const tr = rows.map(r => `<tr><td>${esc(fmt.format(r.start))}</td><td>#${nr.get(r.id)}${firstOf.get(r.id) === r.start ? ' <span class="new">neu</span>' : ""}</td><td>${icon[r.dev] || esc(r.dev)}</td><td>${esc(r.mode)}</td><td>${dur(r.last - r.start)}</td></tr>`).join("");
    const p = `${n} Besucher seit dem Launch · ${firsts.length} davon mit Uhrzeit (Aufzeichnung seit 07.12.2026) · ${rows.length} Besuche · Zeiten in deutscher Zeit · Dauer auf ca. 30 Sek. genau`;
    const table = `<tr><th>Ankunft</th><th>Besucher</th><th>Gerät</th><th>Lobby</th><th>Dauer</th></tr>${tr || '<tr><td colspan="5">Noch keine Besuche aufgezeichnet.</td></tr>'}`;
    return this.statsHtml("museum", key, "flomado. museum – Besucher", p, table);
  }

  async fetch(req) {
    const url = new URL(req.url);
    if (url.searchParams.has("time")) return new Response(JSON.stringify({ t: Date.now() }), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
    if (url.searchParams.has("stats")) {
      if (await sha256(url.searchParams.get("stats") || "") !== STATS_HASH) return new Response("not found", { status: 404 });
      const key = url.searchParams.get("stats") || "";
      return url.searchParams.get("v") === "sniper" ? this.gameStats(key) : this.statsPage(key);
    }
    if (url.searchParams.get("g") === "sniper") {
      const id = url.searchParams.get("pid") || "", sid = url.searchParams.get("s") || "", dev = url.searchParams.get("d") || "", src = url.searchParams.get("m") || "";
      const full = ["0", "1", "2"].includes(url.searchParams.get("f")) ? +url.searchParams.get("f") : null;
      const played = Math.min(999, parseInt(url.searchParams.get("p"), 10) || 0), won = Math.min(999, parseInt(url.searchParams.get("w"), 10) || 0);
      let cc = String((req.cf && req.cf.country) || req.headers.get("cf-ipcountry") || "").toUpperCase(); if (!/^[A-Z]{2}$/.test(cc)) cc = "";
      if (/^[a-z0-9]{12,32}$/.test(id) && /^[a-z0-9]{8,24}$/.test(sid) && DEVS.includes(dev) && GAME_SRC.includes(src))
        this.gameSession(id, sid, dev, src, platform(req.headers.get("user-agent")), cc, played, won, full);
      return new Response("{}", { headers: { "content-type": "application/json", "cache-control": "no-store", ...CORS } });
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
