// flomado. museum – Multiplayer-Relay
// Ein Durable Object verwaltet alle Räume: max. 10 Spieler pro Museum, danach wird ein neues geöffnet.
// Der Server speichert nichts und kennt keine Namen: Er leitet nur die Positionsdaten
// jedes Spielers an die anderen im selben Raum weiter (keine IP-Adressen, keine Logs).
const MAX = 10, MAX_LEN = 200, MIN_GAP = 40; // ms zwischen Nachrichten pro Spieler

export class Lobby {
  constructor(state) { this.state = state; this.lastMsg = new Map(); }

  async fetch(req) {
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
