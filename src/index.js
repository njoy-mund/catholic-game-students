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

    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    // 1. Multiplayer WebSocket route: /api/room/ROOM-CODE
    if (url.pathname.startsWith("/api/room/")) {
      const roomCode = url.pathname.split("/").pop();
      const roomId = env.GAME_ROOMS.idFromName(roomCode);
      return env.GAME_ROOMS.get(roomId).fetch(request);
    }

    // 2. AI Assistant route: POST /api/ask-ai
    if (url.pathname === "/api/ask-ai" && request.method === "POST") {
      try {
        const { question } = await request.json();
        const reply = await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
          messages: [
            {
              role: "system",
              content: "You are a kind, faithful Catholic study assistant for students. Keep answers clear, accurate, and encouraging."
            },
            { role: "user", content: question }
          ]
        });
        return Response.json(reply, { headers: corsHeaders });
      } catch (err) {
        return Response.json(
          { response: "AI Error: " + err.message },
          { status: 500, headers: corsHeaders }
        );
      }
    }

    // 3A. Save Teacher Custom Vocabulary: POST /api/vocab
    if (url.pathname === "/api/vocab" && request.method === "POST") {
      try {
        const { title, words } = await request.json();
        if (!title || !Array.isArray(words) || words.length === 0) {
          return Response.json({ error: "Title and at least one word are required." }, { status: 400, headers: corsHeaders });
        }

        // Generate a clean, easy-to-read classroom code (e.g., FAITH-492)
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let suffix = "";
        for (let i = 0; i < 4; i++) {
          suffix += chars[Math.floor(Math.random() * chars.length)];
        }
        const code = "VOCAB-" + suffix;

        await env.DB.prepare(
          "INSERT INTO vocab_lists (code, title, words_json) VALUES (?, ?, ?)"
        )
          .bind(code, title.trim(), JSON.stringify(words))
          .run();

        return Response.json({ success: true, code, title: title.trim() }, { headers: corsHeaders });
      } catch (err) {
        return Response.json({ error: err.message }, { status: 500, headers: corsHeaders });
      }
    }

    // 3B. Load Vocabulary by Code: GET /api/vocab/VOCAB-XXXX
    if (url.pathname.startsWith("/api/vocab/") && request.method === "GET") {
      try {
        const code = decodeURIComponent(url.pathname.replace("/api/vocab/", "")).trim().toUpperCase();
        const row = await env.DB.prepare(
          "SELECT code, title, words_json, created_at FROM vocab_lists WHERE code = ?"
        )
          .bind(code)
          .first();

        if (!row) {
          return Response.json({ error: "Vocabulary code not found." }, { status: 404, headers: corsHeaders });
        }

        return Response.json(
          {
            code: row.code,
            title: row.title,
            words: JSON.parse(row.words_json),
            created_at: row.created_at
          },
          { headers: corsHeaders }
        );
      } catch (err) {
        return Response.json({ error: err.message }, { status: 500, headers: corsHeaders });
      }
    }

    // 4. Serve your existing static games and pages
    return env.ASSETS.fetch(request);
  }
};
