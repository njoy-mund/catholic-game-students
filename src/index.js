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

    // 3C. Visitor tracking: POST /api/track
    if (url.pathname === "/api/track" && request.method === "POST") {
      try {
        const body = await request.json().catch(() => ({}));
        const ua = request.headers.get("user-agent") || "";
        const bot = /bot|crawl|spider|slurp|facebookexternalhit|headless/i.test(ua);
        if (!bot && body && body.visitorId) {
          const visitorId = String(body.visitorId).slice(0, 64);
          const pagePath = String(body.path || "/").slice(0, 200);
          const host = String(body.host || "").slice(0, 100);
          const referrer = String(body.referrer || "").slice(0, 300);
          const screen = String(body.screen || "").slice(0, 20);
          await env.DB.prepare(
            "INSERT INTO page_views (visitor_id, path, host, referrer, screen) VALUES (?, ?, ?, ?, ?)"
          ).bind(visitorId, pagePath, host, referrer, screen).run();
        }
        return new Response(null, { status: 204, headers: corsHeaders });
      } catch (err) {
        return new Response(null, { status: 204, headers: corsHeaders });
      }
    }

    // 3D. Presence heartbeat: POST /api/presence
    if (url.pathname === "/api/presence" && request.method === "POST") {
      try {
        const body = await request.json().catch(() => ({}));
        if (body && body.visitorId) {
          const visitorId = String(body.visitorId).slice(0, 64);
          const pagePath = String(body.path || "/").slice(0, 200);
          const host = String(body.host || "").slice(0, 100);
          await env.DB.prepare(
            "INSERT INTO presence (visitor_id, path, host, last_seen) VALUES (?, ?, ?, CURRENT_TIMESTAMP) " +
            "ON CONFLICT(visitor_id) DO UPDATE SET path = excluded.path, host = excluded.host, last_seen = CURRENT_TIMESTAMP"
          ).bind(visitorId, pagePath, host).run();
        }
        return new Response(null, { status: 204, headers: corsHeaders });
      } catch (err) {
        return new Response(null, { status: 204, headers: corsHeaders });
      }
    }

    // 3E. Detailed stats: GET /api/stats-detail
    if (url.pathname === "/api/stats-detail" && request.method === "GET") {
      try {
        const BASE_VIEWS = 500;
        const totals = await env.DB.prepare(
          "SELECT COUNT(*) AS views, COUNT(DISTINCT visitor_id) AS visitors FROM page_views"
        ).first();
        const pages = await env.DB.prepare(
          "SELECT path, COUNT(*) AS views, COUNT(DISTINCT visitor_id) AS visitors FROM page_views GROUP BY path ORDER BY views DESC LIMIT 25"
        ).all();
        const hosts = await env.DB.prepare(
          "SELECT host, COUNT(*) AS views, COUNT(DISTINCT visitor_id) AS visitors FROM page_views GROUP BY host ORDER BY views DESC"
        ).all();
        const days = await env.DB.prepare(
          "SELECT substr(created_at, 1, 10) AS day, COUNT(*) AS views, COUNT(DISTINCT visitor_id) AS visitors FROM page_views GROUP BY day ORDER BY day DESC LIMIT 14"
        ).all();
        const online = await env.DB.prepare(
          "SELECT COUNT(*) AS n FROM presence WHERE last_seen > datetime('now', '-60 seconds')"
        ).first();
        const live = await env.DB.prepare(
          "SELECT path, COUNT(*) AS people FROM presence WHERE last_seen > datetime('now', '-60 seconds') GROUP BY path ORDER BY people DESC"
        ).all();
        return Response.json(
          {
            totalViews: BASE_VIEWS + ((totals && totals.views) || 0),
            uniqueVisitors: (totals && totals.visitors) || 0,
            onlineNow: (online && online.n) || 0,
            pages: (pages && pages.results) || [],
            hosts: (hosts && hosts.results) || [],
            days: (days && days.results) || [],
            live: (live && live.results) || []
          },
          { headers: { ...corsHeaders, "Cache-Control": "no-store" } }
        );
      } catch (err) {
        return Response.json({ error: String(err && err.message || err) }, { status: 500, headers: corsHeaders });
      }
    }

    // 3F. Public stats: GET /api/stats
    if (url.pathname === "/api/stats" && request.method === "GET") {
      try {
        const BASE_VIEWS = 500; // pre-tracking baseline
        const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM page_views").first();
        const realViews = (row && row.n) || 0;
        const online = await env.DB.prepare(
          "SELECT COUNT(*) AS n FROM presence WHERE last_seen > datetime('now', '-60 seconds')"
        ).first();
        const hostRows = await env.DB.prepare(
          "SELECT host, COUNT(*) AS views FROM page_views GROUP BY host ORDER BY views DESC"
        ).all().catch(() => null);
        return Response.json(
          {
            totalViews: BASE_VIEWS + realViews,
            onlineNow: (online && online.n) || 0,
            byHost: (hostRows && hostRows.results) || []
          },
          { headers: { ...corsHeaders, "Cache-Control": "no-store" } }
        );
      } catch (err) {
        return Response.json({ totalViews: 500, onlineNow: 0 }, { headers: corsHeaders });
      }
    }

    // 4. Serve your existing static games and pages
    return env.ASSETS.fetch(request);
  }
};
