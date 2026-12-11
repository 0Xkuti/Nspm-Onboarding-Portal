module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const SUPABASE_URL = (process.env.SUPABASE_URL || "").trim().replace(/\/$/, "");
  const SUPABASE_KEY = (process.env.SUPABASE_PUBLISHABLE_KEY || "").trim();

  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return res.status(500).json({
      error: "Server Supabase configuration missing. Add SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in Vercel and Redeploy.",
      hasUrl: Boolean(SUPABASE_URL),
      hasKey: Boolean(SUPABASE_KEY)
    });
  }

  try {
    const bodyObj = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const { path, method = "GET", body = null, adminToken = null, prefer = null } = bodyObj;

    if (!path || typeof path !== "string" || !path.startsWith("/")) {
      return res.status(400).json({ error: "Invalid request path." });
    }

    const allowedPrefixes = ["/rest/v1/", "/auth/v1/token"];
    if (!allowedPrefixes.some((prefix) => path.startsWith(prefix))) {
      return res.status(403).json({ error: "Endpoint not allowed through proxy." });
    }

    const headers = {
      "Content-Type": "application/json",
      apikey: SUPABASE_KEY
    };

    if (adminToken) {
      headers.Authorization = `Bearer ${adminToken}`;
    } else if (SUPABASE_KEY.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${SUPABASE_KEY}`;
    }

    if (prefer) {
      headers.Prefer = prefer;
    }

    const fetchOptions = { method, headers };
    if (body !== null && method !== "GET" && method !== "HEAD") {
      fetchOptions.body = JSON.stringify(body);
    }

    const upstream = await fetch(`${SUPABASE_URL}${path}`, fetchOptions);
    const responseText = await upstream.text();

    res.status(upstream.status);
    res.setHeader("Content-Type", upstream.headers.get("content-type") || "application/json");
    return res.send(responseText);
  } catch (err) {
    console.error("Proxy error:", err);
    return res.status(500).json({ error: err.message || "Proxy request failed." });
  }
};
