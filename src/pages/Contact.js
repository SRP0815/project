import React, { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just simulate sending
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section>
      <h2>Contact</h2>
      <p style={{color:"var(--muted)", marginTop:8}}>Want to collaborate? Send a message — this form uses mailto for simplicity.</p>

      <form onSubmit={handleSubmit} style={{marginTop:12, maxWidth:540, display:"flex", flexDirection:"column", gap:8}}>
        <input required name="name" placeholder="Your name" style={{padding:10, borderRadius:8, border:"1px solid #e6e9ef"}}/>
        <input required type="email" name="email" placeholder="Your email" style={{padding:10, borderRadius:8, border:"1px solid #e6e9ef"}}/>
        <textarea required name="message" rows="6" placeholder="Message" style={{padding:10, borderRadius:8, border:"1px solid #e6e9ef"}}/>
        <button className="btn" type="submit">Send</button>
      </form>

      {sent && <div style={{marginTop:12, color:"green"}}>Message simulated as sent ✔️</div>}
    </section>
  );
}
