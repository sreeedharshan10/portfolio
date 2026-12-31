import { useEffect, useRef, useState } from "react";
import SITE from "../content.js";
import { PageHead, reveal } from "../components/ui.jsx";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [token, setToken] = useState("");
  const widgetRef = useRef(null);
  const widgetId = useRef(null);
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;
    let script = document.querySelector('script[data-turnstile]');
    const render = () => {
      if (cancelled || !widgetRef.current || !window.turnstile) return;
      widgetId.current = window.turnstile.render(widgetRef.current, {
        sitekey: siteKey,
        callback: setToken,
        "expired-callback": () => setToken(""),
        "error-callback": () => { setToken(""); setStatus("Verification could not load. Please try again later."); },
      });
    };
    if (window.turnstile) render();
    else {
      if (!script) {
        script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.dataset.turnstile = "true";
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
    }
    return () => {
      cancelled = true;
      script?.removeEventListener("load", render);
      if (widgetId.current !== null && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [siteKey]);

  async function onSubmit(e) {
    e.preventDefault();
    if (!token || sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setStatus("Sending your message…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email: data.get("email"), message: data.get("message"), token }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");
      form.reset();
      setStatus("Your message has been sent. Thank you!");
    } catch (error) {
      setStatus(error.message || "Unable to send your message. Please try again.");
    } finally {
      setSending(false);
      setToken("");
      if (widgetId.current !== null && window.turnstile) window.turnstile.reset(widgetId.current);
    }
  }

  return (
    <>
      <PageHead
        eyebrow="~/contact"
        title="Let’s build something"
        titleClass="page-title--contact"
        lede="Open to data, ML and AI engineering roles, freelance projects and interesting conversations."
      />
      <div className="page-body contact-wrap">
        <div className="panel contacts" {...reveal(0)}>
          {SITE.contacts.map((c) => (
            <div className="contact" key={c.k}>
              <span className="contact__k">{c.k}</span>
              {c.href ? (
                <a
                  className="contact__v"
                  href={c.href}
                  target={c.href.startsWith("mailto:") ? "_self" : "_blank"}
                  rel="noopener"
                >
                  {c.v}
                </a>
              ) : (
                <span className="contact__v">{c.v}</span>
              )}
            </div>
          ))}
        </div>
        <form className="form" onSubmit={onSubmit} {...reveal(1)}>
          <div className="field">
            <label htmlFor="c-name">name</label>
            <input id="c-name" name="name" type="text" placeholder="Your name" autoComplete="name" maxLength={100} required />
          </div>
          <div className="field">
            <label htmlFor="c-email">email</label>
            <input id="c-email" name="email" type="email" placeholder="you@domain.com" autoComplete="email" maxLength={254} required />
          </div>
          <div className="field">
            <label htmlFor="c-msg">message</label>
            <textarea id="c-msg" name="message" placeholder="Tell me about your project…" maxLength={5000} required />
          </div>
          <div ref={widgetRef} />
          {!siteKey && <p>Contact form verification is not configured.</p>}
          <button className="btn btn--primary" type="submit" disabled={!token || sending}>{sending ? "sending…" : "send message"}</button>
          <p className="form-status" role="status" aria-live="polite">{status}</p>
        </form>
      </div>
    </>
  );
}
