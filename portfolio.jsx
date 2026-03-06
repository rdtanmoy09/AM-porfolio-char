// ============================================================
// ALEX MERCER — PORTFOLIO
// Dark Terminal Futurism aesthetic
// Technologies: React 18, Tailwind CSS (CDN), Framer Motion
// ============================================================

import { useState, useEffect, useRef, useCallback } from "react";

// ─────────────────────────────────────────────
// § CONSTANTS & DATA
// ─────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Skills", href: "skills" },
  { label: "Projects", href: "projects" },
  { label: "Contact", href: "contact" },
];

const TECH_STACK = [
  { name: "HTML5", icon: "🌐", color: "#E34F26" },
  { name: "CSS3", icon: "🎨", color: "#1572B6" },
  { name: "JavaScript", icon: "⚡", color: "#F7DF1E" },
  { name: "TypeScript", icon: "🔷", color: "#3178C6" },
  { name: "React", icon: "⚛️", color: "#61DAFB" },
  { name: "Next.js", icon: "▲", color: "#FFFFFF" },
  { name: "Tailwind", icon: "💨", color: "#06B6D4" },
  { name: "Git", icon: "🌿", color: "#F05032" },
];

const SKILLS = [
  { name: "HTML & CSS", level: 96 },
  { name: "JavaScript (ES2024)", level: 91 },
  { name: "TypeScript", level: 84 },
  { name: "React", level: 89 },
  { name: "Next.js", level: 82 },
  { name: "Tailwind CSS", level: 94 },
  { name: "Responsive Design", level: 97 },
  { name: "SEO & Performance", level: 78 },
];

const PROJECTS = [
  {
    id: 1,
    title: "NovaDash",
    tag: "SaaS Dashboard",
    description:
      "A real-time analytics dashboard built with Next.js 15 and TypeScript. Features live data streaming, dark/light modes, and role-based auth.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
    color: "#00FF94",
    year: "2024",
    lines: "12,400",
  },
  {
    id: 2,
    title: "PixelForge",
    tag: "Design Tool",
    description:
      "Browser-based pixel art editor using Canvas API and React. Supports layers, undo/redo, export to PNG/SVG, and real-time collaboration via WebSockets.",
    tech: ["React", "Canvas API", "WebSockets", "Zustand"],
    color: "#00C3FF",
    year: "2024",
    lines: "8,700",
  },
  {
    id: 3,
    title: "ShiftCMS",
    tag: "Content Platform",
    description:
      "A headless CMS with a Next.js frontend. Markdown + MDX support, ISR caching, and a custom rich-text editor built from scratch.",
    tech: ["Next.js", "MDX", "PostgreSQL", "Prisma"],
    color: "#FF6B6B",
    year: "2023",
    lines: "19,200",
  },
  {
    id: 4,
    title: "EchoUI",
    tag: "Component Library",
    description:
      "An open-source React component library with 40+ accessible components. Tree-shakeable, fully typed, with Storybook documentation.",
    tech: ["React", "TypeScript", "Storybook", "Vitest"],
    color: "#FFD93D",
    year: "2023",
    lines: "6,100",
  },
];

const TIMELINE = [
  {
    year: "2019",
    title: "First Line of Code",
    desc: "Wrote 'Hello World' in HTML and was instantly hooked. Spent the next 6 months obsessing over CSS.",
  },
  {
    year: "2020",
    title: "JavaScript Awakening",
    desc: "Dived deep into vanilla JS. Built my first interactive projects — a weather app, a quiz game, a to-do list.",
  },
  {
    year: "2021",
    title: "React & the Ecosystem",
    desc: "Discovered React and never looked back. Learned state management, hooks, and the component model.",
  },
  {
    year: "2022",
    title: "Going Full-Stack",
    desc: "Added Next.js, databases, and APIs to my toolkit. Launched my first production SaaS product.",
  },
  {
    year: "2023",
    title: "TypeScript Convert",
    desc: "Adopted TypeScript across all projects. Open-sourced EchoUI, my first component library.",
  },
  {
    year: "2024",
    title: "Senior Developer",
    desc: "Leading frontend architecture at scale. Mentoring junior devs and speaking at local meetups.",
  },
];

const TERMINAL_COMMANDS = {
  help: () => `Available commands:
  help       — Show this menu
  about      — Who is Alex?
  skills     — Tech stack
  projects   — Featured work
  contact    — Get in touch
  whoami     — Personality dump
  clear      — Clear terminal`,

  about: () => `> Alex Mercer // Full-Stack Web Developer
> Location: San Francisco, CA
> Experience: 5+ years
> Specialty: React · Next.js · TypeScript · Tailwind
> Status: [OPEN TO WORK]
> Bio: I turn caffeine and ideas into fast, beautiful web apps.`,

  skills: () => `> Tech Stack:
  ▸ HTML/CSS    ████████████ 96%
  ▸ JavaScript  ███████████░ 91%
  ▸ TypeScript  ██████████░░ 84%
  ▸ React       ███████████░ 89%
  ▸ Next.js     ██████████░░ 82%
  ▸ Tailwind    ████████████ 94%`,

  projects: () => `> Featured Projects:
  [1] NovaDash     — SaaS analytics dashboard
  [2] PixelForge   — Browser pixel art editor
  [3] ShiftCMS     — Headless CMS platform
  [4] EchoUI       — React component library
  → Navigate to /projects for full details`,

  contact: () => `> Contact Info:
  Email:    alex@mercer.dev
  GitHub:   github.com/alexmercer
  LinkedIn: linkedin.com/in/alexmercer
  Twitter:  @alexmercer_dev`,

  whoami: () => `> Alex Mercer
  Runs on: Coffee ☕ + lo-fi beats 🎵
  Debug method: console.log() everything
  Tabs vs Spaces: Tabs (fight me)
  Favorite CSS property: grid-template-areas
  Current obsession: React Server Components
  Life philosophy: Ship it, then perfect it.`,

  github: () => `> Opening GitHub... → github.com/alexmercer
  (Not a real link — this is a portfolio demo!)`,

  clear: () => null,
};

// ─────────────────────────────────────────────
// § HOOKS
// ─────────────────────────────────────────────

/**
 * useTypewriter
 * Animates a string character by character.
 * @param {string} text - The full string to animate
 * @param {number} speed - ms per character (default 60)
 * @param {number} delay - initial delay before starting (default 0)
 * Returns: { displayText, isDone }
 */
function useTypewriter(text, speed = 60, delay = 0) {
  const [displayText, setDisplayText] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    setDisplayText("");
    setIsDone(false);
    let charIndex = 0;
    let timer;

    const startTimer = setTimeout(() => {
      timer = setInterval(() => {
        charIndex++;
        setDisplayText(text.slice(0, charIndex));
        if (charIndex >= text.length) {
          clearInterval(timer);
          setIsDone(true);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(startTimer);
      clearInterval(timer);
    };
  }, [text, speed, delay]);

  return { displayText, isDone };
}

/**
 * useScrollReveal
 * Returns a ref and a boolean `isVisible`.
 * Attaches an IntersectionObserver to the ref element.
 * Used to trigger animations when sections enter the viewport.
 */
function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

// ─────────────────────────────────────────────
// § UI COMPONENTS
// ─────────────────────────────────────────────

/**
 * Preloader
 * Full-screen boot-screen overlay.
 * Props: { onComplete } — callback when animation finishes
 * State: progress (0→100), phase (0=booting,1=loading,2=init,3=done)
 * Uses requestAnimationFrame for smooth progress bar.
 * Fades out and calls onComplete after 2600ms.
 */
function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const startRef = useRef(null);

  useEffect(() => {
    const DURATION = 2200;
    let rafId;

    function animate(timestamp) {
      if (!startRef.current) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const pct = Math.min(100, Math.round((elapsed / DURATION) * 100));
      setProgress(pct);

      // Phase transitions based on progress
      if (pct > 30) setPhase(1);
      if (pct > 65) setPhase(2);
      if (pct > 90) setPhase(3);

      if (pct < 100) {
        rafId = requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(onComplete, 600);
        }, 300);
      }
    }

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const phases = [
    "Initializing system...",
    "Loading portfolio...",
    "Mounting components...",
    "Ready.",
  ];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#050505",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "opacity 0.6s ease",
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? "none" : "all",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,255,148,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,148,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* AM Monogram */}
      <div style={{ position: "relative", marginBottom: 40 }}>
        <svg width="100" height="80" viewBox="0 0 100 80">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <text
            x="50%"
            y="70"
            textAnchor="middle"
            fill="none"
            stroke="#00FF94"
            strokeWidth="1.5"
            fontSize="64"
            fontWeight="900"
            filter="url(#glow)"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            AM
          </text>
        </svg>
      </div>

      {/* Phase text */}
      <div
        style={{
          color: "#00FF94",
          fontSize: 13,
          letterSpacing: "0.15em",
          marginBottom: 32,
          minHeight: 20,
        }}
      >
        {phases[phase]}
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: 280,
          background: "#1a1a1a",
          height: 2,
          borderRadius: 2,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #00FF94, #00C3FF)",
            width: `${progress}%`,
            transition: "width 0.05s linear",
            boxShadow: "0 0 12px #00FF94",
          }}
        />
      </div>
      <div
        style={{
          color: "#333",
          fontSize: 11,
          marginTop: 12,
          letterSpacing: "0.1em",
        }}
      >
        {progress}%
      </div>
    </div>
  );
}

/**
 * GridBackground
 * Renders the animated dot-grid background used on all pages.
 * Pure CSS — no JS needed. Applied via inline style.
 */
function GridBackground() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        backgroundImage:
          "radial-gradient(circle, rgba(0,255,148,0.12) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
        opacity: 0.6,
      }}
    />
  );
}

/**
 * GlitchText
 * Renders text with a CSS glitch animation on hover.
 * Props: { children, className, style }
 * Uses a pseudo-element trick via a data-text attribute
 * to render offset colored copies of the text.
 */
function GlitchText({ children, style = {} }) {
  const [glitching, setGlitching] = useState(false);

  return (
    <span
      onMouseEnter={() => setGlitching(true)}
      onMouseLeave={() => setGlitching(false)}
      style={{
        position: "relative",
        display: "inline-block",
        color: "#00FF94",
        ...style,
      }}
    >
      {children}
      {glitching && (
        <>
          <span
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              color: "#00C3FF",
              clipPath: "polygon(0 20%, 100% 20%, 100% 40%, 0 40%)",
              transform: "translateX(-2px)",
              opacity: 0.8,
            }}
          >
            {children}
          </span>
          <span
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              color: "#FF6B6B",
              clipPath: "polygon(0 60%, 100% 60%, 100% 80%, 0 80%)",
              transform: "translateX(2px)",
              opacity: 0.8,
            }}
          >
            {children}
          </span>
        </>
      )}
    </span>
  );
}

/**
 * Navbar
 * Sticky navigation bar.
 * Props: { activePage, onNavigate }
 * `activePage` string drives the active underline indicator.
 * `onNavigate(href)` scrolls to the target section.
 * `scrolled` boolean adds blur+border on scroll.
 */
function Navbar({ activePage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "0 24px",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(5,5,5,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid #1a1a1a" : "1px solid transparent",
        transition: "all 0.3s ease",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {/* Logo */}
      <button
        onClick={() => onNavigate("home")}
        style={{ background: "none", border: "none", cursor: "pointer" }}
      >
        <GlitchText
          style={{
            fontSize: 22,
            fontWeight: 900,
            fontFamily: "Syne, sans-serif",
          }}
        >
          AM
        </GlitchText>
      </button>

      {/* Desktop links */}
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {NAV_LINKS.map(({ label, href }) => (
          <button
            key={href}
            onClick={() => {
              onNavigate(href);
              setMenuOpen(false);
            }}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: activePage === href ? "#00FF94" : "#666",
              fontSize: 12,
              letterSpacing: "0.12em",
              padding: "8px 14px",
              borderBottom:
                activePage === href
                  ? "1px solid #00FF94"
                  : "1px solid transparent",
              transition: "all 0.2s ease",
              fontFamily: "'JetBrains Mono', monospace",
            }}
            onMouseEnter={(e) => {
              if (activePage !== href) e.target.style.color = "#aaa";
            }}
            onMouseLeave={(e) => {
              if (activePage !== href) e.target.style.color = "#666";
            }}
          >
            {label.toLowerCase()}
          </button>
        ))}
      </div>
    </nav>
  );
}

/**
 * Terminal
 * Interactive terminal component on the Home page.
 * State:
 *   lines — array of { type: "input"|"output", text }
 *   inputValue — current typed string
 * handleKeyDown — intercepts Enter key, looks up TERMINAL_COMMANDS[cmd]
 * "clear" command resets lines to empty array.
 */
function Terminal() {
  const [lines, setLines] = useState([
    {
      type: "output",
      text: 'Welcome to AM Terminal v2.4.0\nType "help" to see available commands.',
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key !== "Enter") return;
      const cmd = inputValue.trim().toLowerCase();
      if (!cmd) return;

      const newLines = [...lines, { type: "input", text: `$ ${inputValue}` }];

      if (cmd === "clear") {
        setLines([]);
      } else {
        const handler = TERMINAL_COMMANDS[cmd];
        const output = handler
          ? handler()
          : `command not found: ${cmd}\nType "help" for available commands.`;
        setLines([...newLines, { type: "output", text: output }]);
      }
      setInputValue("");
    },
    [inputValue, lines],
  );

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      style={{
        background: "#0a0a0a",
        border: "1px solid #1e1e1e",
        borderRadius: 8,
        padding: 0,
        overflow: "hidden",
        boxShadow: isFocused
          ? "0 0 0 1px #00FF9433, 0 0 40px #00FF9411"
          : "0 0 0 1px #1a1a1a",
        transition: "box-shadow 0.3s ease",
        cursor: "text",
        fontFamily: "'JetBrains Mono', monospace",
        maxWidth: 560,
        width: "100%",
      }}
    >
      {/* Title bar */}
      <div
        style={{
          background: "#111",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          borderBottom: "1px solid #1e1e1e",
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#FF5F57",
            display: "inline-block",
          }}
        />
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#FFBD2E",
            display: "inline-block",
          }}
        />
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#28C840",
            display: "inline-block",
          }}
        />
        <span style={{ color: "#333", fontSize: 11, marginLeft: 8 }}>
          alex@mercer: ~
        </span>
      </div>

      {/* Output area */}
      <div
        style={{
          padding: 16,
          minHeight: 220,
          maxHeight: 280,
          overflowY: "auto",
          fontSize: 12,
          lineHeight: 1.7,
        }}
      >
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              color: line.type === "input" ? "#00C3FF" : "#a0a0a0",
              whiteSpace: "pre-wrap",
              marginBottom: 8,
            }}
          >
            {line.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input row */}
      <div
        style={{
          borderTop: "1px solid #1e1e1e",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span style={{ color: "#00FF94", fontSize: 12 }}>$</span>
        <input
          ref={inputRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="type a command..."
          style={{
            background: "none",
            border: "none",
            outline: "none",
            color: "#00C3FF",
            fontSize: 12,
            flex: 1,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        />
        <span
          style={{
            width: 8,
            height: 14,
            background: "#00FF94",
            display: "inline-block",
            animation: "blink 1.1s step-end infinite",
          }}
        />
      </div>
    </div>
  );
}

/**
 * SkillBar
 * Individual animated skill bar.
 * Props: { name, level, isVisible, delay }
 * `level` is a percentage 0–100.
 * Width animates from 0 → level% when `isVisible` becomes true.
 * `delay` staggers each bar for a cascading reveal effect.
 */
function SkillBar({ name, level, isVisible, delay = 0 }) {
  const [animatedWidth, setAnimatedWidth] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => setAnimatedWidth(level), delay);
    return () => clearTimeout(timer);
  }, [isVisible, level, delay]);

  return (
    <div style={{ marginBottom: 20 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <span
          style={{
            color: "#aaa",
            fontSize: 13,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {name}
        </span>
        <span
          style={{
            color: "#00FF94",
            fontSize: 12,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {level}%
        </span>
      </div>
      <div
        style={{
          height: 3,
          background: "#1a1a1a",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${animatedWidth}%`,
            background: "linear-gradient(90deg, #00FF94, #00C3FF)",
            boxShadow: "0 0 12px #00FF9466",
            transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1)",
            borderRadius: 2,
          }}
        />
      </div>
    </div>
  );
}

/**
 * ProjectCard
 * Individual project card with hover reveal effect.
 * Props: { project, index }
 * `hovered` state toggles the full description and tech tags.
 * Subtle border-glow uses the project's unique `color` prop.
 */
function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0d0d0d",
        border: `1px solid ${hovered ? project.color + "44" : "#1e1e1e"}`,
        borderRadius: 8,
        padding: 28,
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxShadow: hovered ? `0 0 30px ${project.color}18` : "none",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        opacity: isVisible ? 1 : 0,
        transitionDelay: `${index * 0.1}s`,
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 12,
        }}
      >
        <div>
          <span
            style={{
              fontSize: 10,
              color: project.color,
              letterSpacing: "0.15em",
              fontFamily: "'JetBrains Mono', monospace",
              background: project.color + "15",
              padding: "3px 8px",
              borderRadius: 3,
            }}
          >
            {project.tag.toUpperCase()}
          </span>
        </div>
        <span
          style={{
            color: "#333",
            fontSize: 11,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {project.year}
        </span>
      </div>

      <h3
        style={{
          color: "#f0f0f0",
          fontSize: 22,
          fontWeight: 700,
          marginBottom: 10,
          fontFamily: "Syne, sans-serif",
        }}
      >
        {project.title}
      </h3>

      <p
        style={{
          color: "#666",
          fontSize: 13,
          lineHeight: 1.7,
          marginBottom: 16,
          maxHeight: hovered ? 200 : 60,
          overflow: "hidden",
          transition: "max-height 0.4s ease",
        }}
      >
        {project.description}
      </p>

      {/* Tech tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {project.tech.map((t) => (
          <span
            key={t}
            style={{
              fontSize: 10,
              color: "#555",
              border: "1px solid #2a2a2a",
              padding: "3px 10px",
              borderRadius: 20,
              fontFamily: "'JetBrains Mono', monospace",
              transition: "all 0.2s ease",
              ...(hovered ? { color: "#888", borderColor: "#3a3a3a" } : {}),
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Lines of code badge */}
      <div
        style={{
          marginTop: 20,
          paddingTop: 16,
          borderTop: "1px solid #1a1a1a",
        }}
      >
        <span
          style={{
            color: "#333",
            fontSize: 11,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          ~{project.lines} lines of code
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// § PAGE SECTIONS
// ─────────────────────────────────────────────

/**
 * SectionWrapper
 * A shared layout wrapper for all page sections.
 * Props: { id, children, style }
 * Adds consistent padding, max-width centering, and scroll-margin-top
 * so Navbar doesn't overlap when navigating.
 */
function SectionWrapper({ id, children, style = {} }) {
  return (
    <section
      id={id}
      style={{
        minHeight: "100vh",
        padding: "100px 24px 80px",
        maxWidth: 1100,
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
        scrollMarginTop: 64,
        ...style,
      }}
    >
      {children}
    </section>
  );
}

/**
 * SectionLabel
 * The small green label above section titles. e.g. "// 01 — ABOUT"
 */
function SectionLabel({ index, label }) {
  return (
    <div
      style={{
        color: "#00FF94",
        fontSize: 11,
        letterSpacing: "0.2em",
        fontFamily: "'JetBrains Mono', monospace",
        marginBottom: 16,
      }}
    >
      // 0{index} — {label.toUpperCase()}
    </div>
  );
}

// ─── HOME PAGE ───────────────────────────────

function HomePage() {
  const headline = "Full-Stack Web Developer";
  const { displayText, isDone } = useTypewriter(headline, 55, 600);

  return (
    <SectionWrapper
      id="home"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          marginBottom: 16,
          fontFamily: "'JetBrains Mono', monospace",
          color: "#00FF94",
          fontSize: 12,
          letterSpacing: "0.15em",
        }}
      >
        Hi, I'm
      </div>

      <h1
        style={{
          fontSize: "clamp(52px, 8vw, 96px)",
          fontWeight: 900,
          lineHeight: 1.05,
          marginBottom: 20,
          color: "#f0f0f0",
          fontFamily: "Syne, sans-serif",
          letterSpacing: "-0.02em",
        }}
      >
        Alex
        <br />
        <GlitchText style={{ color: "#00FF94" }}>Mercer</GlitchText>
      </h1>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          marginBottom: 32,
          height: 32,
        }}
      >
        <span
          style={{
            color: "#888",
            fontSize: "clamp(16px, 2.5vw, 22px)",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {displayText}
        </span>
        {!isDone && (
          <span
            style={{
              width: 2,
              height: "1.2em",
              background: "#00FF94",
              display: "inline-block",
              animation: "blink 1s step-end infinite",
            }}
          />
        )}
      </div>

      <p
        style={{
          color: "#555",
          fontSize: 15,
          maxWidth: 520,
          lineHeight: 1.8,
          marginBottom: 40,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        I craft fast, accessible, and beautifully designed web experiences. From
        pixel-perfect UIs to production-ready full-stack apps — I turn{" "}
        <span style={{ color: "#00FF9488" }}>ideas into interfaces</span>.
      </p>

      {/* CTA Buttons */}
      <div
        style={{ display: "flex", gap: 16, marginBottom: 80, flexWrap: "wrap" }}
      >
        <button
          onClick={() =>
            document
              .getElementById("projects")
              .scrollIntoView({ behavior: "smooth" })
          }
          style={{
            background: "#00FF94",
            color: "#050505",
            border: "none",
            padding: "14px 28px",
            borderRadius: 6,
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            letterSpacing: "0.05em",
            fontFamily: "'JetBrains Mono', monospace",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: "0 0 20px #00FF9444",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 0 30px #00FF9466";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 0 20px #00FF9444";
          }}
        >
          View My Work →
        </button>
        <button
          onClick={() =>
            document
              .getElementById("contact")
              .scrollIntoView({ behavior: "smooth" })
          }
          style={{
            background: "transparent",
            color: "#00FF94",
            border: "1px solid #00FF9444",
            padding: "14px 28px",
            borderRadius: 6,
            fontSize: 13,
            cursor: "pointer",
            letterSpacing: "0.05em",
            fontFamily: "'JetBrains Mono', monospace",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = "#00FF94";
            e.target.style.background = "#00FF9411";
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = "#00FF9444";
            e.target.style.background = "transparent";
          }}
        >
          Let's Talk
        </button>
      </div>

      {/* Terminal */}
      <div>
        <div
          style={{
            color: "#333",
            fontSize: 11,
            letterSpacing: "0.12em",
            marginBottom: 12,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          // interactive terminal — try typing something
        </div>
        <Terminal />
      </div>
    </SectionWrapper>
  );
}

// ─── ABOUT PAGE ──────────────────────────────

function AboutPage() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <SectionWrapper id="about">
      <SectionLabel index={1} label="About" />
      <h2
        style={{
          fontSize: "clamp(36px, 5vw, 60px)",
          fontWeight: 800,
          color: "#f0f0f0",
          fontFamily: "Syne, sans-serif",
          marginBottom: 60,
          letterSpacing: "-0.02em",
        }}
      >
        The developer
        <br />
        <span style={{ color: "#00FF94" }}>behind the code.</span>
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60,
          marginBottom: 80,
        }}
      >
        {/* Bio */}
        <div
          ref={ref}
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s ease",
          }}
        >
          <p
            style={{
              color: "#888",
              lineHeight: 1.9,
              fontSize: 15,
              marginBottom: 20,
            }}
          >
            I'm <strong style={{ color: "#f0f0f0" }}>Alex Mercer</strong>, a
            full-stack web developer based in San Francisco, CA. I've been
            building for the web since 2019, and every project still gives me
            the same rush as my first "Hello World."
          </p>
          <p
            style={{
              color: "#888",
              lineHeight: 1.9,
              fontSize: 15,
              marginBottom: 20,
            }}
          >
            My obsession? The intersection of{" "}
            <span style={{ color: "#00FF94" }}>performance</span> and{" "}
            <span style={{ color: "#00C3FF" }}>aesthetics</span>. I believe a
            great web experience should be fast, accessible, and beautiful — not
            three separate goals, but one unified standard.
          </p>
          <p style={{ color: "#888", lineHeight: 1.9, fontSize: 15 }}>
            When I'm not pushing commits, I'm at a coffee shop with lo-fi beats
            in my ears, contributing to open source, or mentoring junior
            developers at local meetups.
          </p>
        </div>

        {/* Stats panel */}
        <div
          style={{
            background: "#0d0d0d",
            border: "1px solid #1a1a1a",
            borderRadius: 8,
            padding: 28,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s ease 0.15s",
          }}
        >
          {[
            { label: "Years of experience", value: "5+" },
            { label: "Projects shipped", value: "40+" },
            { label: "Open source contributions", value: "180+" },
            { label: "Cups of coffee (approx.)", value: "∞" },
          ].map(({ label, value }) => (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "16px 0",
                borderBottom: "1px solid #1a1a1a",
              }}
            >
              <span style={{ color: "#555", fontSize: 13 }}>{label}</span>
              <span
                style={{
                  color: "#00FF94",
                  fontWeight: 700,
                  fontSize: 18,
                  fontFamily: "Syne, sans-serif",
                }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div>
        <h3
          style={{
            color: "#f0f0f0",
            fontSize: 24,
            fontWeight: 700,
            marginBottom: 40,
            fontFamily: "Syne, sans-serif",
          }}
        >
          The Journey
        </h3>
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: 80,
              top: 0,
              bottom: 0,
              width: 1,
              background:
                "linear-gradient(180deg, #00FF94, #00C3FF, transparent)",
              opacity: 0.3,
            }}
          />

          {TIMELINE.map(({ year, title, desc }, i) => (
            <TimelineItem
              key={year}
              year={year}
              title={title}
              desc={desc}
              index={i}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function TimelineItem({ year, title, desc, index }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        gap: 32,
        marginBottom: 40,
        alignItems: "flex-start",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateX(0)" : "translateX(-20px)",
        transition: `all 0.6s ease ${index * 0.1}s`,
      }}
    >
      <div
        style={{
          minWidth: 64,
          textAlign: "right",
          color: "#00FF94",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12,
          fontWeight: 700,
          paddingTop: 4,
        }}
      >
        {year}
      </div>

      <div
        style={{
          width: 9,
          height: 9,
          borderRadius: "50%",
          background: "#00FF94",
          marginTop: 6,
          flexShrink: 0,
          boxShadow: "0 0 12px #00FF94",
        }}
      />

      <div>
        <div
          style={{
            color: "#f0f0f0",
            fontSize: 16,
            fontWeight: 600,
            marginBottom: 6,
            fontFamily: "Syne, sans-serif",
          }}
        >
          {title}
        </div>
        <div style={{ color: "#555", fontSize: 13, lineHeight: 1.7 }}>
          {desc}
        </div>
      </div>
    </div>
  );
}

// ─── SKILLS PAGE ─────────────────────────────

function SkillsPage() {
  const { ref: skillsRef, isVisible: skillsVisible } = useScrollReveal();
  const { ref: techRef, isVisible: techVisible } = useScrollReveal();

  return (
    <SectionWrapper id="skills">
      <SectionLabel index={2} label="Skills" />
      <h2
        style={{
          fontSize: "clamp(36px, 5vw, 60px)",
          fontWeight: 800,
          color: "#f0f0f0",
          fontFamily: "Syne, sans-serif",
          marginBottom: 60,
          letterSpacing: "-0.02em",
        }}
      >
        What I<br />
        <span style={{ color: "#00C3FF" }}>bring to the table.</span>
      </h2>

      {/* Skill Bars */}
      <div ref={skillsRef} style={{ maxWidth: 640, marginBottom: 80 }}>
        {SKILLS.map(({ name, level }, i) => (
          <SkillBar
            key={name}
            name={name}
            level={level}
            isVisible={skillsVisible}
            delay={i * 100}
          />
        ))}
      </div>

      {/* Tech Stack Icons */}
      <div>
        <h3
          style={{
            color: "#f0f0f0",
            fontSize: 20,
            fontWeight: 700,
            marginBottom: 30,
            fontFamily: "Syne, sans-serif",
          }}
        >
          Tech Stack
        </h3>
        <div
          ref={techRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: 16,
          }}
        >
          {TECH_STACK.map(({ name, icon, color }, i) => (
            <TechCard
              key={name}
              name={name}
              icon={icon}
              color={color}
              isVisible={techVisible}
              delay={i * 70}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function TechCard({ name, icon, color, isVisible, delay }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0d0d0d",
        border: `1px solid ${hovered ? color + "44" : "#1a1a1a"}`,
        borderRadius: 8,
        padding: "20px 16px",
        textAlign: "center",
        cursor: "default",
        transition: "all 0.25s ease",
        boxShadow: hovered ? `0 0 20px ${color}22` : "none",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
      <div
        style={{
          color: hovered ? color : "#888",
          fontSize: 12,
          fontFamily: "'JetBrains Mono', monospace",
          transition: "color 0.25s",
        }}
      >
        {name}
      </div>
    </div>
  );
}

// ─── PROJECTS PAGE ───────────────────────────

function ProjectsPage() {
  return (
    <SectionWrapper id="projects">
      <SectionLabel index={3} label="Projects" />
      <h2
        style={{
          fontSize: "clamp(36px, 5vw, 60px)",
          fontWeight: 800,
          color: "#f0f0f0",
          fontFamily: "Syne, sans-serif",
          marginBottom: 16,
          letterSpacing: "-0.02em",
        }}
      >
        Things I've
        <br />
        <span style={{ color: "#FF6B6B" }}>built and shipped.</span>
      </h2>
      <p
        style={{
          color: "#555",
          fontSize: 14,
          marginBottom: 60,
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        // hover cards to reveal details
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: 24,
        }}
      >
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}

// ─── CONTACT PAGE ────────────────────────────

/**
 * ContactForm
 * Controlled form component.
 * formData — object holding { name, email, message }
 * handleChange — generic handler that spreads new values into formData
 * handleSubmit — prevents default, simulates a send, shows success state
 * submitted — boolean that reveals the success message
 */
function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const { ref, isVisible } = useScrollReveal();

  const handleChange = useCallback((e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!formData.name || !formData.email || !formData.message) return;
      setSending(true);
      setTimeout(() => {
        setSending(false);
        setSubmitted(true);
      }, 1500);
    },
    [formData],
  );

  const inputStyle = {
    width: "100%",
    background: "#0d0d0d",
    border: "1px solid #1e1e1e",
    borderRadius: 6,
    padding: "14px 16px",
    color: "#f0f0f0",
    fontSize: 14,
    fontFamily: "system-ui, sans-serif",
    outline: "none",
    transition: "border-color 0.2s ease",
    boxSizing: "border-box",
  };

  const socialLinks = [
    { name: "GitHub", handle: "@alexmercer", icon: "⌥" },
    { name: "LinkedIn", handle: "in/alexmercer", icon: "◈" },
    { name: "Twitter", handle: "@alexmercer_dev", icon: "◆" },
    { name: "Email", handle: "alex@mercer.dev", icon: "◉" },
  ];

  return (
    <SectionWrapper id="contact">
      <SectionLabel index={4} label="Contact" />
      <h2
        style={{
          fontSize: "clamp(36px, 5vw, 60px)",
          fontWeight: 800,
          color: "#f0f0f0",
          fontFamily: "Syne, sans-serif",
          marginBottom: 16,
          letterSpacing: "-0.02em",
        }}
      >
        Let's build
        <br />
        <span style={{ color: "#00FF94" }}>something great.</span>
      </h2>
      <p
        style={{
          color: "#555",
          fontSize: 15,
          marginBottom: 60,
          maxWidth: 460,
          lineHeight: 1.8,
        }}
      >
        I'm currently open to freelance work and full-time opportunities. If you
        have a project in mind, let's talk.
      </p>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}
        ref={ref}
      >
        {/* Form */}
        <div
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateX(0)" : "translateX(-24px)",
            transition: "all 0.7s ease",
          }}
        >
          {submitted ? (
            <div
              style={{
                background: "#00FF9411",
                border: "1px solid #00FF9444",
                borderRadius: 8,
                padding: 40,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 16 }}>✓</div>
              <div
                style={{
                  color: "#00FF94",
                  fontSize: 18,
                  fontWeight: 700,
                  fontFamily: "Syne, sans-serif",
                  marginBottom: 8,
                }}
              >
                Message Sent!
              </div>
              <div style={{ color: "#555", fontSize: 14 }}>
                I'll get back to you within 24 hours.
              </div>
            </div>
          ) : (
            <div>
              <div style={{ marginBottom: 20 }}>
                <label
                  style={{
                    display: "block",
                    color: "#555",
                    fontSize: 11,
                    letterSpacing: "0.12em",
                    fontFamily: "'JetBrains Mono', monospace",
                    marginBottom: 8,
                  }}
                >
                  NAME
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#00FF9444")}
                  onBlur={(e) => (e.target.style.borderColor = "#1e1e1e")}
                />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label
                  style={{
                    display: "block",
                    color: "#555",
                    fontSize: 11,
                    letterSpacing: "0.12em",
                    fontFamily: "'JetBrains Mono', monospace",
                    marginBottom: 8,
                  }}
                >
                  EMAIL
                </label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  type="email"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#00FF9444")}
                  onBlur={(e) => (e.target.style.borderColor = "#1e1e1e")}
                />
              </div>
              <div style={{ marginBottom: 28 }}>
                <label
                  style={{
                    display: "block",
                    color: "#555",
                    fontSize: 11,
                    letterSpacing: "0.12em",
                    fontFamily: "'JetBrains Mono', monospace",
                    marginBottom: 8,
                  }}
                >
                  MESSAGE
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
                  onFocus={(e) => (e.target.style.borderColor = "#00FF9444")}
                  onBlur={(e) => (e.target.style.borderColor = "#1e1e1e")}
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={sending}
                style={{
                  background: sending ? "#1a1a1a" : "#00FF94",
                  color: sending ? "#555" : "#050505",
                  border: "none",
                  padding: "14px 32px",
                  borderRadius: 6,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: sending ? "not-allowed" : "pointer",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.05em",
                  transition: "all 0.3s ease",
                  boxShadow: sending ? "none" : "0 0 20px #00FF9444",
                }}
              >
                {sending ? "Sending..." : "Send Message →"}
              </button>
            </div>
          )}
        </div>

        {/* Social links */}
        <div
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateX(0)" : "translateX(24px)",
            transition: "all 0.7s ease 0.15s",
          }}
        >
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                color: "#333",
                fontSize: 11,
                letterSpacing: "0.12em",
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: 24,
              }}
            >
              // find me here
            </div>
            {socialLinks.map(({ name, handle, icon }) => (
              <SocialLink key={name} name={name} handle={handle} icon={icon} />
            ))}
          </div>

          <div
            style={{
              background: "#0d0d0d",
              border: "1px solid #1a1a1a",
              borderRadius: 8,
              padding: 24,
            }}
          >
            <div
              style={{
                color: "#00FF94",
                fontSize: 11,
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: 12,
              }}
            >
              $ availability --status
            </div>
            <div
              style={{
                color: "#f0f0f0",
                fontSize: 14,
                marginBottom: 8,
                fontFamily: "Syne, sans-serif",
                fontWeight: 600,
              }}
            >
              🟢 Currently Available
            </div>
            <div style={{ color: "#555", fontSize: 12, lineHeight: 1.7 }}>
              Open to: Freelance projects, Full-time roles, Remote-first teams
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function SocialLink({ name, handle, icon }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "14px 0",
        borderBottom: "1px solid #111",
        cursor: "pointer",
        transition: "all 0.2s ease",
      }}
    >
      <span
        style={{
          color: hovered ? "#00FF94" : "#333",
          fontSize: 18,
          transition: "color 0.2s",
          width: 24,
          textAlign: "center",
        }}
      >
        {icon}
      </span>
      <div>
        <div
          style={{
            color: hovered ? "#f0f0f0" : "#888",
            fontSize: 13,
            transition: "color 0.2s",
          }}
        >
          {name}
        </div>
        <div
          style={{
            color: hovered ? "#00FF94" : "#333",
            fontSize: 11,
            fontFamily: "'JetBrains Mono', monospace",
            transition: "color 0.2s",
          }}
        >
          {handle}
        </div>
      </div>
      <span
        style={{
          marginLeft: "auto",
          color: hovered ? "#00FF94" : "#222",
          transition: "color 0.2s",
        }}
      >
        →
      </span>
    </div>
  );
}

/**
 * Footer
 * Simple footer with copyright, quick links, and a fun terminal-style tagline.
 */
function Footer({ onNavigate }) {
  return (
    <footer
      style={{
        borderTop: "1px solid #111",
        padding: "40px 24px",
        position: "relative",
        zIndex: 1,
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 20,
        }}
      >
        <div>
          <div
            style={{
              color: "#00FF94",
              fontWeight: 900,
              fontSize: 18,
              fontFamily: "Syne, sans-serif",
              marginBottom: 6,
            }}
          >
            AM
          </div>
          <div style={{ color: "#333", fontSize: 11 }}>
            © {new Date().getFullYear()} Alex Mercer. Built with React + ❤️
          </div>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {NAV_LINKS.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => onNavigate(href)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#333",
                fontSize: 11,
                letterSpacing: "0.1em",
                fontFamily: "'JetBrains Mono', monospace",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#00FF94")}
              onMouseLeave={(e) => (e.target.style.color = "#333")}
            >
              {label.toLowerCase()}
            </button>
          ))}
        </div>
        <div style={{ color: "#222", fontSize: 10 }}>
          &lt;/built with passion&gt;
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────
// § ROOT APP
// ─────────────────────────────────────────────

/**
 * App (default export)
 * Root component managing:
 *   isLoading — controls Preloader visibility
 *   activePage — drives Navbar active state via IntersectionObserver
 *
 * onNavigate(sectionId) — scrolls to a section by ID.
 * Intersection observer watches all 5 sections and updates activePage
 * as the user scrolls, creating a "scrollspy" effect.
 */
export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activePage, setActivePage] = useState("home");

  // Scrollspy: observe each section and update activePage
  useEffect(() => {
    if (isLoading) return;
    const sectionIds = ["home", "about", "skills", "projects", "contact"];
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActivePage(id);
        },
        { threshold: 0.3, rootMargin: "-64px 0px 0px 0px" },
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [isLoading]);

  const onNavigate = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      {/* ── Google Fonts injection ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Syne:wght@700;800;900&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        html { scroll-behavior: smooth; }

        body {
          background: #050505;
          color: #f0f0f0;
          font-family: system-ui, sans-serif;
          overflow-x: hidden;
        }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050505; }
        ::-webkit-scrollbar-thumb { background: #00FF9433; border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: #00FF9466; }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>

      {/* Pre-loader */}
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      {!isLoading && (
        <>
          <GridBackground />
          <Navbar activePage={activePage} onNavigate={onNavigate} />

          <main>
            <HomePage />
            <AboutPage />
            <SkillsPage />
            <ProjectsPage />
            <ContactPage />
          </main>

          <Footer onNavigate={onNavigate} />
        </>
      )}
    </>
  );
}
