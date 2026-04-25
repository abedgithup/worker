const userID = "3d75d07e-a861-43be-8007-3f8b180995e5"; // 🔑 Replace with your UUID (generate one at https://www.uuidgenerator.net/)

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === `/${userID}`) {
      const upgradeHeader = request.headers.get("Upgrade");
      if (upgradeHeader === "websocket") {
        return handleWebSocket(request, url.searchParams.get("vless") === "true");
      }
      return new Response("Expected WebSocket", { status: 400 });
    }
    return new Response("Not found", { status: 404 });
  }
};

async function handleWebSocket(request, isVless) {
  const webSocketPair = new WebSocketPair();
  const [client, server] = Object.values(webSocketPair);

  server.accept();

  if (isVless) {
    // Basic VLESS over WebSocket handling
    server.addEventListener("message", event => {
      // Forward data as needed
      server.send(event.data);
    });
  }

  return new Response(null, { status: 101, webSocket: client });
}