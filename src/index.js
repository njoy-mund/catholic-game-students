export class GameRoom {
  constructor(state, env) {
    this.state = state;
  }
  async fetch(request) {
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.state.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(ws, message) {
    for (const peer of this.state.getWebSockets()) {
      if (peer !== ws) peer.send(message);
    }
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Multiplayer WebSocket route: /api/room/ROOM-CODE
    if (url.pathname.startsWith("/api/room/")) {
      const roomCode = url.pathname.split("/").pop();
      const roomId = env.GAME_ROOMS.idFromName(roomCode);
      return env.GAME_ROOMS.get(roomId).fetch(request);
    }

    // 2. AI Assistant route: POST /api/ask-ai
    if (url.pathname === "/api/ask-ai" && request.method === "POST") {
      const { question } = await request.json();
      const reply = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
        messages: [
          {
            role: "system",
            content: "You are a kind, faithful Catholic study assistant for students. Keep answers clear, accurate, and encouraging."
          },
          { role: "user", content: question }
        ]
      });
      return Response.json(reply);
    }

    // 3. Serve your existing static games and pages
    return env.ASSETS.fetch(request);
  }
};
