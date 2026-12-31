const json = (body, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

async function notify(env, message) {
  await env.DB.prepare("UPDATE contact_messages SET last_notification_attempt_at = datetime('now') WHERE id = ?").bind(message.id).run();
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `contact/${message.id}`,
    },
    body: JSON.stringify({
      from: env.NOTIFICATION_FROM,
      to: [env.NOTIFICATION_TO],
      reply_to: message.email,
      subject: "New portfolio contact message",
      text: `From: ${message.name} <${message.email}>\n\n${message.message}`,
    }),
  });
  if (!response.ok) throw new Error(`Notification failed with status ${response.status}`);
  await env.DB.prepare("UPDATE contact_messages SET notification_sent_at = datetime('now') WHERE id = ?").bind(message.id).run();
}

async function contact(request, env, ctx) {
  if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);
  if (request.headers.get("Origin") !== new URL(request.url).origin) return json({ error: "Invalid origin." }, 403);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return json({ error: "Invalid request." }, 415);
  if (Number(request.headers.get("content-length")) > 12000) return json({ error: "Message is too large." }, 413);
  let data;
  try {
    const text = await request.text();
    if (text.length > 12000) return json({ error: "Message is too large." }, 413);
    data = JSON.parse(text);
  } catch {
    return json({ error: "Invalid request." }, 400);
  }
  const { name, email, message, token } = data ?? {};
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string" || typeof token !== "string") return json({ error: "Please complete all fields." }, 400);
  const entry = { id: crypto.randomUUID(), name: name.trim(), email: email.trim(), message: message.trim() };
  if (!entry.name || entry.name.length > 100 || entry.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email) || !entry.message || entry.message.length > 5000 || token.length > 2048) return json({ error: "Please check your details and try again." }, 400);
  const ip = request.headers.get("CF-Connecting-IP");
  if (!ip || !(await env.CONTACT_LIMITER.limit({ key: ip })).success) return json({ error: "Too many requests. Please try again later." }, 429);
  const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
  });
  if (!verification.ok || !(await verification.json()).success) return json({ error: "Verification failed. Please try again." }, 400);
  await env.DB.prepare("INSERT INTO contact_messages (id, name, email, message) VALUES (?, ?, ?, ?)").bind(entry.id, entry.name, entry.email, entry.message).run();
  ctx.waitUntil(notify(env, entry).catch((error) => console.error("Contact notification failed", entry.id, error)));
  return json({ ok: true });
}

export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname === "/api/contact") {
      try { return await contact(request, env, ctx); }
      catch (error) {
        console.error("Contact request failed", error);
        return json({ error: "Unable to send your message. Please try again." }, 500);
      }
    }
    return json({ error: "Not found." }, 404);
  },
  async scheduled(event, env, ctx) {
    const { results } = await env.DB.prepare("SELECT id, name, email, message FROM contact_messages WHERE notification_sent_at IS NULL AND (last_notification_attempt_at IS NULL OR last_notification_attempt_at < datetime('now', '-30 minutes')) ORDER BY created_at LIMIT 20").all();
    for (const entry of results) {
      try { await notify(env, entry); }
      catch (error) { console.error("Contact notification retry failed", entry.id, error); }
    }
  },
};
