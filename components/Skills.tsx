"use client";

const skills = [
  { emoji: "🏗️", name: "HTML", level: 95 },
  { emoji: "🎨", name: "CSS", level: 90 },
  { emoji: "⚡", name: "JavaScript", level: 88 },
  { emoji: "⚛️", name: "React.js", level: 90 },
  { emoji: "▲", name: "Next.js", level: 85 },
  { emoji: "💨", name: "Tailwind CSS", level: 92 },
  { emoji: "💅", name: "Styled Components", level: 80 },
  { emoji: "🦜", name: "LangChain", level: 65 },
  { emoji: "🐙", name: "Git & GitHub", level: 85 },
];

const categories = [
  {
    label: "Frontend",
    emoji: "🖥️",
    items: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Tailwind CSS", "Styled Components"],
  },
  {
    label: "AI & Tools",
    emoji: "🤖",
    items: ["LangChain", "Claude AI API", "Supabase"],
  },
  {
    label: "Dev Tools",
    emoji: "🔧",
    items: ["Git & GitHub", "VS Code", "Vercel", "MongoDB", "Node.js"],
  },
];

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "100px 0", background: "var(--bg-secondary)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div className="section-label" style={{ marginBottom: 12, textAlign: "center" }}>// tech_stack</div>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 800, textAlign: "center", marginBottom: 60, letterSpacing: "-0.02em" }}>
          Skills & Technologies
        </h2>

        {/* Skills grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12, marginBottom: 60 }}>
          {skills.map((s, i) => (
            <div key={i} className="skill-badge" style={{ flexDirection: "column", textAlign: "center", padding: 20 }}>
              <span style={{ fontSize: "2rem", marginBottom: 8 }}>{s.emoji}</span>
              <span style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: 10 }}>{s.name}</span>
              {/* Progress bar */}
              <div style={{ width: "100%", height: 4, background: "var(--border)", borderRadius: 2, overflow: "hidden" }}>
                <div style={{ width: `${s.level}%`, height: "100%", background: "linear-gradient(90deg, var(--accent), #a855f7)", borderRadius: 2, transition: "width 1s ease" }} />
              </div>
              <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: 4 }}>{s.level}%</span>
            </div>
          ))}
        </div>

        {/* Category chips */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
          {categories.map((cat, i) => (
            <div key={i} className="card" style={{ padding: 24 }}>
              <div style={{ fontWeight: 700, fontSize: "1rem", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <span>{cat.emoji}</span> {cat.label}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {cat.items.map(item => (
                  <span key={item} style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8, padding: "5px 12px", fontSize: "0.8rem", color: "var(--text-muted)" }}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
