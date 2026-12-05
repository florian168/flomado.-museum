// /mp → WebSocket-Weiterleitung an den Multiplayer-Worker "flomado-museum-mp" (Service-Binding MP)
export async function onRequest({ request, env }) {
  if (!env.MP) return new Response("multiplayer server not connected yet", { status: 503 });
  return env.MP.fetch(request);
}
