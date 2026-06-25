"use client";
import { GitBranch, Star, GitFork, Users, ExternalLink } from "lucide-react";

const repos = [
  {
    name: "ecommerce-grocery-store",
    desc: "Full-featured online grocery store with cart, auth & Stripe payments.",
    stars: 12,
    forks: 4,
    language: "TypeScript",
    color: "#3178c6",
    topics: ["nextjs", "tailwindcss", "stripe", "mongodb"],
    url: "https://github.com/arsdevlabs",
  },
  {
    name: "analytics-dashboard",
    desc: "Real-time business analytics dashboard with interactive Chart.js visualizations.",
    stars: 9,
    forks: 3,
    language: "JavaScript",
    color: "#f1e05a",
    topics: ["react", "chartjs", "restapi", "typescript"],
    url: "https://github.com/arsdevlabs",
  },
  {
    name: "job-portal-app",
    desc: "Complete job board platform for employers and job seekers with JWT auth.",
    stars: 7,
    forks: 2,
    language: "JavaScript",
    color: "#f1e05a",
    topics: ["nextjs", "nodejs", "mongodb", "jwt"],
    url: "https://github.com/arsdevlabs",
  },
  {
    name: "replygenie-ai-reviews",
    desc: "AI-powered review reply assistant using Claude API for local businesses.",
    stars: 21,
    forks: 6,
    language: "TypeScript",
    color: "#3178c6",
    topics: ["claude-ai", "nextjs", "supabase", "langchain"],
    url: "https://github.com/arsdevlabs",
  },
  {
    name: "ars-devlabs-website",
    desc: "Official ARS DevLabs agency website built with Next.js & Framer Motion.",
    stars: 5,
    forks: 1,
    language: "TypeScript",
    color: "#3178c6",
    topics: ["nextjs", "framer-motion", "sanity-cms"],
    url: "https://github.com/arsdevlabs",
  },
  {
    name: "portfolio-v2",
    desc: "Personal developer portfolio with dark/light theme and typewriter animation.",
    stars: 8,
    forks: 2,
    language: "TypeScript",
    color: "#3178c6",
    topics: ["nextjs", "tailwindcss", "portfolio"],
    url: "https://github.com/arsdevlabs",
  },
];

const stats = [
  { label: "Repositories", value: "12+", emoji: "📦" },
  { label: "Total Stars", value: "62+", emoji: "⭐" },
  { label: "Contributions", value: "200+", emoji: "🔥" },
  { label: "Followers", value: "30+", emoji: "👥" },
];

export default function GitHubSection() {
  return (
    <section id="github" style={{ padding: "100px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div className="section-label" style={{ marginBottom: 12, textAlign: "center" }}>// open_source</div>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 800, textAlign: "center", marginBottom: 12, letterSpacing: "-0.02em" }}>
          GitHub Activity
        </h2>
        <p style={{ textAlign: "center", color: "var(--text-muted)", marginBottom: 48, maxWidth: 480, margin: "0 auto 48px" }}>
          Check out my open-source work and contributions.
        </p>

        {/* GitHub profile banner */}
        <div className="card" style={{ padding: 28, marginBottom: 40, display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent), #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", flexShrink: 0 }}>
            🐙
          </div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "1.15rem", fontWeight: 700, marginBottom: 4 }}>@arshitariq</div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>Building cool stuff with React, Next.js & AI</div>
          </div>
          <a href="https://github.com/arshitariq" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ flexShrink: 0 }}>
            <GitBranch size={16} /> Follow on GitHub
          </a>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16, marginBottom: 48 }}>
          {stats.map((s, i) => (
            <div key={i} className="card" style={{ padding: 20, textAlign: "center" }}>
              <div style={{ fontSize: "1.8rem", marginBottom: 4 }}>{s.emoji}</div>
              <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--accent)" }}>{s.value}</div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Repos grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
          {repos.map((r, i) => (
            <div key={i} className="card" style={{ padding: 22 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: "0.9rem", color: "var(--accent)" }}>
                  📁 {r.name}
                </div>
                <a href={r.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>
                  <ExternalLink size={14} />
                </a>
              </div>
              <p style={{ color: "var(--text-muted)", fontSize: "0.83rem", lineHeight: 1.6, marginBottom: 14 }}>{r.desc}</p>

              {/* Topics */}
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                {r.topics.map(t => (
                  <span key={t} style={{ background: "rgba(108,99,255,0.1)", color: "var(--accent)", borderRadius: 20, padding: "2px 9px", fontSize: "0.7rem", border: "1px solid rgba(108,99,255,0.2)" }}>
                    {t}
                  </span>
                ))}
              </div>

              {/* Bottom row */}
              <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: "0.78rem", color: "var(--text-muted)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: r.color, display: "inline-block" }} />
                  {r.language}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Star size={12} /> {r.stars}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><GitFork size={12} /> {r.forks}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 40 }}>
          <a href="https://github.com/arshitariq" target="_blank" rel="noopener noreferrer" className="btn-outline">
            <GitBranch size={16} /> View Full GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}
