// flomado. museum – Multiplayer-Relay
// Ein Durable Object verwaltet alle Räume: max. 10 Spieler pro Museum, danach wird ein neues geöffnet.
// Der Server speichert nichts und kennt keine Namen: Er leitet nur die Positionsdaten
// jedes Spielers an die anderen im selben Raum weiter (keine IP-Adressen, keine Logs).
const MAX = 10, MAX_LEN = 200, MIN_GAP = 40; // ms zwischen Nachrichten pro Spieler

export class Lobby {
  constructor(state) { this.state = state; this.lastMsg = new Map(); }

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

  async fetch(req) {
    const url = new URL(req.url);
    if (url.searchParams.has("time")) return new Response(JSON.stringify({ t: Date.now() }), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
    if (url.searchParams.has("visit") || url.searchParams.has("count")) {
      const id = url.searchParams.get("visit") || "";
      const n = this.visits(/^[a-z0-9]{12,32}$/.test(id) ? id : "");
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
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws, msg) {
    if (typeof msg !== "string" || msg.length > MAX_LEN) return;
    const a = ws.deserializeAttachment(); if (!a) return;
    const now = Date.now(), last = this.lastMsg.get(a.id) || 0;
    if (now - last < MIN_GAP) return;
    this.lastMsg.set(a.id, now);
    this.broadcast(ws, a.room, "S|" + a.id + "|" + msg);
  }

  webSocketClose(ws, code) { this.leave(ws); try { ws.close(code === 1005 ? 1000 : code, "bye"); } catch (e) {} }
  webSocketError(ws) { this.leave(ws); }

  leave(ws) {
    const a = ws.deserializeAttachment(); if (!a) return;
    this.lastMsg.delete(a.id);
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
