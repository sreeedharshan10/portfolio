import { useState } from "react";
import SITE from "../content.js";
import { PageHead, reveal } from "../components/ui.jsx";

export default function Contact() {
  const [status, setStatus] = useState("");

  // Opens the visitor's email app, addressed to SITE.email.
  function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const from = String(data.get("email") || "").trim();
    const msg = String(data.get("message") || "").trim();
    const body = `${msg}\n\n— ${name}${from ? ` (${from})` : ""}`;
    const subject = `Portfolio message from ${name || "a visitor"}`;
    setStatus("Opening your email app…");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
            <input id="c-name" name="name" type="text" placeholder="Your name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="c-email">email</label>
            <input id="c-email" name="email" type="email" placeholder="you@domain.com" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="c-msg">message</label>
            <textarea id="c-msg" name="message" placeholder="Tell me about your project…" required />
          </div>
          <button className="btn btn--primary" type="submit">send message</button>
          <p className="form-status" role="status" aria-live="polite">{status}</p>
        </form>
      </div>
    </>
  );
}
