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

    // Only the two places this site is published from may call the API.
    const ALLOWED_ORIGINS = [
      "https://catholic-game-students.njoy-9a7.workers.dev",
      "https://njoy-mund.github.io",
      "http://localhost:8787",
      "http://127.0.0.1:8787"
    ];
    const origin = request.headers.get("origin") || "";
    const originAllowed = ALLOWED_ORIGINS.includes(origin);
    const corsHeaders = {
      "Access-Control-Allow-Origin": originAllowed ? origin : ALLOWED_ORIGINS[0],
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin"
    };

    // ---- basic abuse protection: per-IP rate limits -------------------
    const ip = request.headers.get("cf-connecting-ip") || "unknown";
    const now = Date.now();
    if (!globalThis.__rl) globalThis.__rl = new Map();
    const RL = globalThis.__rl;
    // D1-backed limiter: survives Worker isolate recycling (memory alone did not).
    async function rateLimit(key, limit, windowMs) {
      try {
        const row = await env.DB.prepare("SELECT window_start, hits FROM rate_limits WHERE key = ?").bind(key).first();
        const fresh = !row || (now - row.window_start) > windowMs;
        if (fresh) {
          await env.DB.prepare(
            "INSERT INTO rate_limits (key, window_start, hits) VALUES (?, ?, 1) " +
            "ON CONFLICT(key) DO UPDATE SET window_start = excluded.window_start, hits = 1"
          ).bind(key, now).run();
          return false;
        }
        if (row.hits >= limit) return true;
        await env.DB.prepare("UPDATE rate_limits SET hits = hits + 1 WHERE key = ?").bind(key).run();
        return false;
      } catch (e) {
        return false; // never break the site because the limiter failed
      }
    }
    function rateLimitMemory(key, limit, windowMs) {
      const bucket = RL.get(key) || [];
      const cutoff = now - windowMs;
      const recent = bucket.filter((ts) => ts > cutoff);
      recent.push(now);
      RL.set(key, recent);
      if (RL.size > 5000) {
        for (const k of RL.keys()) { if (k !== key) { RL.delete(k); break; } }
      }
      return recent.length > limit;
    }
    function tooMany() {
      return Response.json(
        { error: "Too many requests. Please slow down." },
        { status: 429, headers: { ...corsHeaders, "Retry-After": "60" } }
      );
    }

    // ---- reject cross-origin API calls from unknown sites -------------
    const isApi = url.pathname.startsWith("/api/");
    if (isApi && origin && !originAllowed) {
      return Response.json({ error: "Origin not allowed." }, { status: 403, headers: corsHeaders });
    }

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
      if (await rateLimit("ai:" + ip, 20, 60_000)) return tooMany();
      try {
        const body = await request.json().catch(() => ({}));
        const question = typeof body.question === "string" ? body.question.trim() : "";
        if (!question || question.length > 2000) {
          return Response.json(
            { response: "Please ask a question under 2000 characters." },
            { status: 400, headers: corsHeaders }
          );
        }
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
          { response: "The study assistant is unavailable right now. Please try again shortly." },
          { status: 503, headers: corsHeaders }
        );
      }
    }

    // 2B. Text-to-speech narration: POST /api/tts
    // Deepgram Aura-1 via Workers AI. The Bible text is fixed, so every generated
    // chapter is cached in R2 (or the Cache API when R2 is not bound) and served
    // from there afterwards: one paid generation per chapter, not per listener.
    if (url.pathname === "/api/tts" && request.method === "POST") {
      if (await rateLimit("tts:" + ip, 30, 60_000)) return tooMany();
      try {
        const body = await request.json().catch(() => ({}));
        const text = typeof body.text === "string" ? body.text.trim() : "";
        const cacheKey = typeof body.cacheKey === "string" ? body.cacheKey.trim().slice(0, 120) : "";
        if (!text || text.length > 6000) {
          return Response.json(
            { error: "Text is required and must be under 6000 characters." },
            { status: 400, headers: corsHeaders }
          );
        }
        const safeKey = cacheKey.replace(/[^A-Za-z0-9._-]/g, "").slice(0, 120);
        const speakers = ["angus", "asteria", "arcas", "orion", "orpheus", "athena", "luna", "zeus", "perseus", "helios", "hera", "stella"];
        const speaker = speakers.includes(body.speaker) ? body.speaker : "angus";
        const objectKey = safeKey ? `tts/${safeKey}.mp3` : "";

        // 1. Serve from cache when this exact text was generated before.
        if (objectKey && env.AUDIO_BUCKET) {
          try {
            const hit = await env.AUDIO_BUCKET.get(objectKey);
            if (hit) {
              return new Response(hit.body, {
                headers: {
                  ...corsHeaders,
                  "Content-Type": "audio/mpeg",
                  "Cache-Control": "public, max-age=31536000, immutable",
                  "X-TTS-Cache": "hit"
                }
              });
            }
          } catch (e) { /* fall through to generation */ }
        }

        // 2. Generate with Deepgram Aura-1 (MPEG audio stream).
        const aiResponse = await env.AI.run(
          "@cf/deepgram/aura-1",
          { text, speaker },
          { returnRawResponse: true }
        );
        if (!aiResponse || !aiResponse.body) {
          return Response.json({ error: "Speech service returned no audio." }, { status: 503, headers: corsHeaders });
        }
        const audioBuffer = await aiResponse.arrayBuffer();
        if (!audioBuffer || audioBuffer.byteLength < 200) {
          return Response.json({ error: "Speech service returned empty audio." }, { status: 503, headers: corsHeaders });
        }

        // 3. Cache it for everyone else (best effort, never fails the request).
        if (objectKey && env.AUDIO_BUCKET) {
          try {
            await env.AUDIO_BUCKET.put(objectKey, audioBuffer, {
              httpMetadata: { contentType: "audio/mpeg" }
            });
          } catch (e) { /* cache write is optional */ }
        }

        return new Response(audioBuffer, {
          headers: {
            ...corsHeaders,
            "Content-Type": "audio/mpeg",
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-TTS-Cache": "miss"
          }
        });
      } catch (err) {
        return Response.json(
          { error: "The narration service is unavailable right now. Please try again shortly." },
          { status: 503, headers: corsHeaders }
        );
      }
    }

    // 3A. Save Teacher Custom Vocabulary: POST /api/vocab
    if (url.pathname === "/api/vocab" && request.method === "POST") {
      if (await rateLimit("vocab-post:" + ip, 10, 60_000)) return tooMany();
      try {
        const body = await request.json().catch(() => ({}));
        const title = typeof body.title === "string" ? body.title.trim().slice(0, 120) : "";
        const words = Array.isArray(body.words)
          ? body.words.slice(0, 200).map((w) => String(w).slice(0, 200))
          : [];
        if (!title || words.length === 0) {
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

        return Response.json({ success: true, code, title }, { headers: corsHeaders });
      } catch (err) {
        return Response.json({ error: "Could not save the vocabulary list." }, { status: 500, headers: corsHeaders });
      }
    }

    // 3B. Load Vocabulary by Code: GET /api/vocab/VOCAB-XXXX
    if (url.pathname.startsWith("/api/vocab/") && request.method === "GET") {
      if (await rateLimit("vocab-get:" + ip, 60, 60_000)) return tooMany();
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
        return Response.json({ error: "Could not load the vocabulary list." }, { status: 500, headers: corsHeaders });
      }
    }

    // 3C. Visitor tracking: POST /api/track
    if (url.pathname === "/api/track" && request.method === "POST") {
      if (await rateLimit("track:" + ip, 120, 60_000)) return new Response(null, { status: 204, headers: corsHeaders });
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
      if (await rateLimit("presence:" + ip, 120, 60_000)) return new Response(null, { status: 204, headers: corsHeaders });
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
      // Admin-only: requires ?key=<STATS_KEY> or the X-Stats-Key header.
      const provided = url.searchParams.get("key") || request.headers.get("x-stats-key") || "";
      if (!env.STATS_KEY || provided !== env.STATS_KEY) {
        return Response.json({ error: "Not authorized." }, { status: 401, headers: corsHeaders });
      }
      if (await rateLimit("stats:" + ip, 60, 60_000)) return tooMany();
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
        return Response.json({ error: "Stats unavailable." }, { status: 500, headers: corsHeaders });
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

    // 4. Serve your existing static games and pages, with security headers
    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("X-Frame-Options", "SAMEORIGIN");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Permissions-Policy", "geolocation=(), microphone=(), camera=()");
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    // The games use inline <script>/<style> and eval-free JS, so 'unsafe-inline' is
    // required for the pages to keep working; scripts are still limited to self + R2 + GA.
    headers.set(
      "Content-Security-Policy",
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://cdn.jsdelivr.net",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: https://api.qrserver.com https://*.r2.dev https://*.workers.dev",
        "media-src 'self' https://pub-940e465cda6146d5a358441d551b89f8.r2.dev",
        "connect-src 'self' https://catholic-game-students.njoy-9a7.workers.dev https://*.r2.dev https://www.google-analytics.com https://cloudflareinsights.com",
        "font-src 'self' data:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'self'"
      ].join("; ")
    );
    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers
    });
  }
};
