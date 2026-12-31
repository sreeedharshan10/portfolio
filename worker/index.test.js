import { test, mock } from "node:test";
import assert from "node:assert/strict";
import worker from "./index.js";

test("valid contact submissions are stored and notified", async () => {
  const statements = [];
  const db = { prepare(sql) { return { bind(...values) { return { async run() { statements.push({ sql, values }); } }; } }; } };
  const env = { DB: db, CONTACT_LIMITER: { async limit() { return { success: true }; } }, TURNSTILE_SECRET_KEY: "secret", RESEND_API_KEY: "key", NOTIFICATION_FROM: "site@example.com", NOTIFICATION_TO: "owner@example.com" };
  const calls = [];
  const fetchMock = mock.method(globalThis, "fetch", async (url) => {
    calls.push(url);
    return Response.json(url.includes("siteverify") ? { success: true } : { id: "email-id" });
  });
  const pending = [];
  try {
    const request = new Request("https://example.com/api/contact", { method: "POST", headers: { Origin: "https://example.com", "Content-Type": "application/json", "CF-Connecting-IP": "192.0.2.1" }, body: JSON.stringify({ name: "Visitor", email: "visitor@example.com", message: "Hello", token: "token" }) });
    const response = await worker.fetch(request, env, { waitUntil(promise) { pending.push(promise); } });
    await Promise.all(pending);
    assert.equal(response.status, 200);
    assert.equal(statements.length, 3);
    assert.match(statements[0].sql, /^INSERT/);
    assert.match(statements[2].sql, /notification_sent_at/);
    assert.equal(calls.length, 2);
  } finally { fetchMock.mock.restore(); }
});

test("untrusted origins cannot submit messages", async () => {
  const request = new Request("https://example.com/api/contact", { method: "POST", headers: { Origin: "https://other.example" } });
  const response = await worker.fetch(request, {}, {});
  assert.equal(response.status, 403);
});
