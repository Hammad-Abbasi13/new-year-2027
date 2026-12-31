"use client";

import { useState } from "react";
import Link from "next/link";

export default function CreatePage() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [message, setMessage] = useState("Wishing you a year filled with peace, success, laughter, and beautiful surprises.");
  const [link, setLink] = useState("");

  function createLink() {
    const url = new URL("/wish", window.location.origin);
    url.searchParams.set("from", from.trim() || "A friend");
    url.searchParams.set("to", to.trim() || "Someone special");
    url.searchParams.set("message", message.trim());
    setLink(url.toString());
  }

  async function copyLink() {
    if (!link) return;
    await navigator.clipboard.writeText(link);
    alert("Your greeting link has been copied.");
  }

  function shareWhatsApp() {
    if (!link) return;
    const text = `I made a New Year 2027 greeting for you ✨ ${link}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return <main className="creator-shell">
    <div className="creator-panel">
      <Link className="back-link" href="/">← Back home</Link>
      <p className="eyebrow">THE WISH STUDIO · 2027</p>
      <h1>Create a<br /><span>little magic.</span></h1>
      <p className="intro">Personalize a golden New Year greeting and share it with someone special.</p>
      <label>Your name<input value={from} onChange={e => setFrom(e.target.value)} placeholder="e.g. Hammad" /></label>
      <label>Recipient&apos;s name<input value={to} onChange={e => setTo(e.target.value)} placeholder="Who are you wishing?" /></label>
      <label>Your message<textarea
                           value={message}
                           onChange={e => setMessage(e.target.value)}
                           rows={8}
                           /></label>
      <button className="gold-button full" onClick={createLink}>Generate greeting link ✦</button>
      {link && <div className="share-result">
        <p className="eyebrow">YOUR GREETING IS READY</p>
        <input readOnly value={link} onFocus={e => e.target.select()} />
        <div className="share-actions"><button className="gold-button" onClick={copyLink}>Copy link</button><button className="outline-button" onClick={shareWhatsApp}>Share on WhatsApp</button></div>
      </div>}
    </div>
    <aside className="creator-preview">
      <div className="preview-card"><p className="eyebrow">A LITTLE NOTE FOR YOU</p><div className="ornament">✧</div><h2>Happy New<br /><span>Year</span></h2><p className="year">TWO THOUSAND TWENTY-SEVEN</p><div className="gold-line" /><p className="to-line">Dear <strong>{to || "Someone special"}</strong>,</p><p className="wish-message">{message}</p><p className="signature"><span>With warm wishes,</span><strong>{from || "Your name"}</strong></p></div>
    </aside>
  </main>;
}