"use client";
import { useEffect, useState } from "react";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import type { AboutProfile } from "@/types";

const ROLES = [
  "Full Stack Developer",
  "Python / Django Engineer",
  "React & Next.js Dev",
  "REST API Specialist",
];

export default function HeroSection({ profile }: { profile: AboutProfile | null }) {
  const [displayed, setDisplayed] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = ROLES[roleIndex];
    const timeout = setTimeout(
      () => {
        if (typing) {
          const next = current.slice(0, displayed.length + 1);
          setDisplayed(next);
          if (next === current) setTimeout(() => setTyping(false), 1800);
        } else {
          const next = displayed.slice(0, -1);
          setDisplayed(next);
          if (next === "") {
            setRoleIndex((i) => (i + 1) % ROLES.length);
            setTyping(true);
          }
        }
      },
      typing ? 75 : 40
    );
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  const firstName = profile?.name?.split(" ")[0] ?? "Your";
  const lastName  = profile?.name?.split(" ").slice(1).join(" ") ?? "Name";

  return (
    <section id="hero" className="hero grid-bg">
      <div className="hero__glow" />

      <div className="container">
        <div className="hero__inner">
          {/* Left content */}
          <div className="hero__content">
            <p className="hero__badge">
              <span className="hero__badge-dot" />
              {profile?.is_available ? "// Available for hire" : "// Currently unavailable"}
            </p>

            <h1 className="hero__name">{firstName}</h1>
            <h1 className="hero__name--orange">{lastName}</h1>

            <div className="hero__role">
              <span className="hero__role-line" />
              <span className="hero__role-text">
                {displayed}
                <span className="hero__cursor" />
              </span>
            </div>

            <p className="hero__bio">
              {profile?.bio_short ||
                "I build robust, scalable web applications from server to browser — clean APIs, performant UIs, and everything in between."}
            </p>

            <div className="hero__buttons">
              <a href="#projects" className="btn-primary">
                View My Work
              </a>
              <a href="#contact" className="btn-outline">
                Get In Touch
              </a>
            </div>

            <div className="hero__social">
              <span className="hero__social-label">Find me on</span>
              {[
                { icon: Github,   href: profile?.github_url   || "#", label: "GitHub" },
                { icon: Linkedin, href: profile?.linkedin_url || "#", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__social-link"
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Right stats */}
          <div className="hero__stats">
            {[
              { value: `${profile?.years_of_experience ?? 3}+`, label: "Years Experience" },
              { value: "20+",  label: "Projects Done" },
              { value: "10+",  label: "Technologies" },
              { value: "100%", label: "Dedication" },
            ].map((s) => (
              <div key={s.label} className="hero__stat">
                <span className="hero__stat-value">{s.value}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll down */}
      <a href="#about" className="hero__scroll">
        scroll
        <ArrowDown size={13} />
      </a>
    </section>
  );
}
