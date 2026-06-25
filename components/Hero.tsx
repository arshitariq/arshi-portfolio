"use client";

import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import Image from "next/image";

const roles = [
  "Frontend Developer",
  "React Specialist",
  "Next.js Engineer",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIdx];
let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 40);
      } else {
        setRoleIdx((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIdx]);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 80,
      }}
    >
      {/* Background Blobs */}
      <div
        className="blob"
        style={{
          width: 500,
          height: 500,
          background: "var(--accent)",
          top: -100,
          right: -100,
        }}
      />
      <div
        className="blob"
        style={{
          width: 400,
          height: 400,
          background: "#a855f7",
          bottom: -100,
          left: -100,
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          className="hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
            alignItems: "center",
          }}
        >
          {/* Left Content */}
          <div className="fade-in-up">
            <div className="section-label" style={{ marginBottom: 16 }}>
              Welcome to my portfolio
            </div>

            <h1
              style={{
                fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: 16,
                letterSpacing: "-0.03em",
              }}
            >
              Hi, I'm <span className="gradient-text">Arshi</span>
            </h1>

            <h2
              style={{
                fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)",
                fontWeight: 600,
                color: "var(--text-muted)",
                marginBottom: 24,
                minHeight: "2rem",
              }}
            >
              <span style={{ color: "var(--accent)" }}>{displayed}</span>
              <span
                className="cursor-blink"
                style={{ color: "var(--accent)" }}
              >
                |
              </span>
            </h2>

            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.8,
                color: "var(--text-muted)",
                marginBottom: 36,
                maxWidth: 500,
              }}
            >
              I build fast, accessible, and visually stunning web experiences.
              Passionate about crafting pixel-perfect UIs with React & Next.js
              that convert visitors into customers.
            </p>

            <div
              style={{
                display: "flex",
                gap: 16,
                flexWrap: "wrap",
                marginBottom: 40,
              }}
            >
              <a href="#projects" className="btn-primary">
                View My Work <ArrowDown size={16} />
              </a>

              <a href="#contact" className="btn-outline">
                Hire Me
              </a>
            </div>
          </div>

          {/* Right Image Section */}
          <div
            className="float-anim"
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              className="pulse-glow"
              style={{
                width: 280,
                height: 280,
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #a855f7 50%, #ec4899 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: 400,
                  height: 400,
                  borderRadius: "50%",
                  overflow: "hidden",
                  position: "relative",
                  background: "var(--bg-secondary)",
                }}
              >
                <Image
                  src="/profile.png"
                  alt="Arshi Profile"
                  fill
                  priority
                  style={{
                    objectFit: "cover",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: 40,
            marginTop: 60,
            flexWrap: "wrap",
          }}
        >
          {[
            { val: "4+", label: "Projects Built" },
            { val: "100%", label: "Client Satisfaction" },
            { val: "5+", label: "Tech Stacks" },
          ].map((s) => (
            <div key={s.val}>
              <div
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  color: "var(--accent)",
                }}
              >
                {s.val}
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}