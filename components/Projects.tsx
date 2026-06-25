"use client";
import { ExternalLink, GitBranch, ArrowRight } from "lucide-react";

const projects = [
  {
    emoji: "🛒",
    title: "E-Commerce Grocery Store",
    desc: "A full-featured online grocery store with product catalog, cart management, user auth, and Stripe payment integration. Built for performance and conversion.",
    tags: ["Next.js", "React", "Tailwind CSS", "Node.js", "MongoDB", "Stripe"],
    github: "https://github.com/arshitariq",
    live: "#",
    color: "#10b981",
    featured: true,
  },
  {
    emoji: "📊",
    title: "Analytical Dashboard",
    desc: "A real-time business analytics dashboard with interactive charts, KPI tracking, data filtering, and export features. Clean, data-driven UI.",
    tags: ["React", "Chart.js", "Tailwind CSS", "REST API", "TypeScript"],
    github: "https://github.com/arshitariq",
    live: "#",
    color: "#6C63FF",
    featured: true,
  },
  {
    emoji: "💼",
    title: "Job Portal",
    desc: "A complete job board platform where employers can post listings and job seekers can apply, filter, and save jobs. Full-stack with auth system.",
    tags: ["Next.js", "Node.js", "MongoDB", "JWT Auth", "Styled Components"],
    github: "https://github.com/arshitariq",
    live: "#",
    color: "#f59e0b",
    featured: false,
  },
  {
    emoji: "🤖",
    title: "ReplyGenie — AI Review Assistant",
    desc: "An AI-powered SaaS tool that generates smart, personalized reply suggestions for Google & Yelp business reviews using Claude AI. Saves time and boosts reputation.",
    tags: ["Next.js", "Claude AI", "Supabase", "Tailwind CSS", "Vercel", "LangChain"],
    github: "https://github.com/arshitariq",
    live: "#",
    color: "#ec4899",
    featured: true,
    badge: "✨ AI-Powered",
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "100px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div className="section-label" style={{ marginBottom: 12, textAlign: "center" }}>// projects_showcase</div>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 800, textAlign: "center", marginBottom: 12, letterSpacing: "-0.02em" }}>
          What I've Built
        </h2>
        <p style={{ textAlign: "center", color: "var(--text-muted)", marginBottom: 60, maxWidth: 500, margin: "0 auto 60px" }}>
          A selection of projects that showcase my skills across the full stack.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
          {projects.map((p, i) => (
            <div key={i} className="card" style={{ padding: 28, position: "relative", overflow: "hidden" }}>
              {/* Top accent line */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: p.color, borderRadius: "16px 16px 0 0" }} />

              {p.badge && (
                <span style={{ background: `${p.color}22`, color: p.color, fontSize: "0.72rem", fontWeight: 600, padding: "3px 10px", borderRadius: 20, border: `1px solid ${p.color}44`, display: "inline-block", marginBottom: 14 }}>
                  {p.badge}
                </span>
              )}

              <div style={{ fontSize: "2.4rem", marginBottom: 12 }}>{p.emoji}</div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 10 }}>{p.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: 18 }}>{p.desc}</p>

              {/* Tags */}
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
                {p.tags.map(t => (
                  <span key={t} style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 6, padding: "3px 8px", fontSize: "0.72rem", color: "var(--text-muted)" }}>{t}</span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: "flex", gap: 12 }}>
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: "8px 16px", fontSize: "0.8rem", flex: 1, justifyContent: "center" }}>
                  <GitBranch size={14} /> Code
                </a>
                <a href={p.live} className="btn-primary" style={{ padding: "8px 16px", fontSize: "0.8rem", flex: 1, justifyContent: "center", background: p.color }}>
                  Live Demo <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 48 }}>
          <a href="https://github.com/arsdevlabs" target="_blank" rel="noopener noreferrer" className="btn-outline">
            View All Projects on GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
