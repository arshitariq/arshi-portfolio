"use client";
import { GitBranch, Mail, Heart, Link2 } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "40px 24px", background: "var(--bg)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
        <div>
          <div style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: "1rem", color: "var(--accent)", marginBottom: 4 }}>&lt;Arshi /&gt;</div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}>Frontend Developer · Lahore 🇵🇰</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-muted)", fontSize: "0.82rem" }}>
          Built with <Heart size={13} style={{ color: "#ec4899", margin: "0 2px" }} /> by Arshi Tariq © {year}
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {[
            { href: "https://github.com/arshitariq", icon: <GitBranch size={18} /> },
            { href: "https://www.linkedin.com/in/arshi-tariq-7a06b6315", icon: <Link2 size={18} /> },
            { href: "mailto:arshitariq376@gmail.com", icon: <Mail size={18} /> },
          ].map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
              style={{ color: "var(--text-muted)", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
            >{s.icon}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
