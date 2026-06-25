"use client";
import { GitBranch, MapPin, Mail, Code2, Link2 } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" style={{ padding: "100px 0", background: "var(--bg-secondary)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div className="section-label" style={{ marginBottom: 12, textAlign: "center" }}>// about_me</div>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 800, textAlign: "center", marginBottom: 60, letterSpacing: "-0.02em" }}>
          Who Am I?
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 60, alignItems: "center" }} className="about-grid">
          {/* Left — Identity card */}
          <div className="card" style={{ padding: 36, textAlign: "center" }}>
           
            <h3 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: 6 }}>Arshi</h3>
            <div style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.9rem", fontFamily: "'Space Mono', monospace", marginBottom: 16 }}>Frontend Developer</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: 24 }}>
              <MapPin size={14} /> Lahore, Pakistan 🇵🇰
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <a href="https://github.com/arshitariq" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: "10px 20px", fontSize: "0.85rem" }}>
                <GitBranch size={15} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/arshi-tariq-7a06b6315" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "10px 20px", fontSize: "0.85rem" }}>
                <Link2 size={15} /> LinkedIn
              </a>
            </div>
          </div>

          {/* Right — Description */}
          <div>
            <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: 16 }}>Building digital experiences that <span className="gradient-text">matter</span></h3>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.9, marginBottom: 16 }}>
              I'm a passionate Frontend Developer based in Lahore, Pakistan.
            </p>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.9, marginBottom: 28 }}>
              I specialize in building conversion-focused, performance-driven web applications using React, Next.js, and Tailwind CSS. From sleek landing pages to complex full-stack apps with AI integration — I bring ideas to life with clean code and sharp design.
            </p>

            {/* Info chips */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {[
                { icon: <Code2 size={14} />, text: "Web App Development" },
                { icon: <Mail size={14} />, text: "arshitariq376@gmail.com" },
                { icon: "🤖", text: "AI Integration" },
                { icon: "📱", text: "Mobile-First Design" },
              ].map((item, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 14px", fontSize: "0.82rem", color: "var(--text-muted)" }}>
                  {item.icon} {item.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
