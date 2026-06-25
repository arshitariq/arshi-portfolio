"use client";
import { useState } from "react";
import { Mail, MessageSquare, Send, MapPin, GitBranch, CheckCircle, Link2 } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    setLoading(false);
    setSent(true);
  };

  return (
    <section id="contact" style={{ padding: "100px 0", background: "var(--bg-secondary)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div className="section-label" style={{ marginBottom: 12, textAlign: "center" }}>// get_in_touch</div>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 800, textAlign: "center", marginBottom: 12, letterSpacing: "-0.02em" }}>
          Let's Work Together
        </h2>
        <p style={{ textAlign: "center", color: "var(--text-muted)", marginBottom: 60, maxWidth: 500, margin: "0 auto 60px" }}>
          Have a project in mind? I'd love to hear about it. Drop a message and I'll get back to you within 24 hours.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 48, alignItems: "start" }} className="contact-grid">
          {/* Left — Info */}
          <div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: 24 }}>Contact Info</h3>
            {[
              { icon: <Mail size={18} />, label: "Email", value: "arshitariq376@gmail.com", href: "mailto:arshitariq376@gmail.com" },
              { icon: <MapPin size={18} />, label: "Location", value: "Lahore, Pakistan 🇵🇰", href: null },
              { icon: <MessageSquare size={18} />, label: "Availability", value: "Open for Onsite & freelance work ", href: null },
            ].map((item, i) => (
              <div key={i} className="card" style={{ padding: 18, marginBottom: 12, display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(108,99,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 2 }}>{item.label}</div>
                  {item.href ? (
                    <a href={item.href} style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--text)", textDecoration: "none" }}>{item.value}</a>
                  ) : (
                    <div style={{ fontSize: "0.88rem", fontWeight: 600 }}>{item.value}</div>
                  )}
                </div>
              </div>
            ))}

            {/* Social links */}
            <div style={{ marginTop: 24 }}>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: 12 }}>Find me on</div>
              <div style={{ display: "flex", gap: 12 }}>
                <a href="https://github.com/arshitariq" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: "10px 18px", fontSize: "0.82rem" }}>
                  <GitBranch size={15} /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/arshi-tariq-7a06b6315" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "10px 18px", fontSize: "0.82rem" }}>
                  <Link2 size={15} /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="card" style={{ padding: 36 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <CheckCircle size={56} style={{ color: "#10b981", margin: "0 auto 16px", display: "block" }} />
                <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: 8 }}>Message Sent! 🎉</h3>
                <p style={{ color: "var(--text-muted)" }}>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }} className="btn-outline" style={{ marginTop: 24 }}>
                  Send Another
                </button>
              </div>
            ) : (
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: 6, color: "var(--text-muted)" }}>Your Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" className="form-input" />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: 6, color: "var(--text-muted)" }}>Email *</label>
                    <input name="email" value={form.email} onChange={handleChange} placeholder="Your Email" className="form-input" />
                  </div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: 6, color: "var(--text-muted)" }}>Subject</label>
                  <input name="subject" value={form.subject} onChange={handleChange} placeholder="Project Inquiry" className="form-input" />
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: 6, color: "var(--text-muted)" }}>Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." rows={5} className="form-input" style={{ resize: "vertical" }} />
                </div>
                <button onClick={handleSubmit} disabled={loading} className="btn-primary" style={{ width: "100%", justifyContent: "center", opacity: loading ? 0.7 : 1 }}>
                  {loading ? "Sending..." : <><Send size={16} /> Send Message</>}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
