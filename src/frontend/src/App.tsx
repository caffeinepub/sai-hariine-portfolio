import {
  Award,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Mic,
  Phone,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ExperienceEntry {
  id: number;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  bullets: string[];
}

interface SkillEntry {
  name: string;
  level: number;
}

interface AchievementEntry {
  icon: React.ReactNode;
  title: string;
  detail: string;
  accent: "amber" | "coral";
}

interface CertEntry {
  title: string;
  issuer: string;
  detail: string;
}

interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
  percentage: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 1,
    role: "Marketing Research Analyst Intern",
    company: "SIMPLR SOLUTIONS",
    period: "02/2026 – 04/2026",
    location: "Coimbatore, India",
    description:
      "Singapore-based SaaS provider specializing in Field Sales Automation, WMS, and DMS for global supply chains.",
    bullets: [
      "Analyzed end-to-end supply chain workflows including Field Sales Automation, DMS, WMS, Last-Mile Delivery, and Multi-Channel Order Management",
      "Applied data analysis, reporting, and research tools to generate actionable insights",
      "Supported business decision-making through structured research deliverables",
    ],
  },
  {
    id: 2,
    role: "Student Intern",
    company:
      "CII-IL — CONFEDERATION OF INDIAN INDUSTRY, INSTITUTE OF LOGISTICS",
    period: "07/2025",
    location: "Chennai, India",
    description:
      "CII-established Centre of Excellence specializing in industry-led research, policy advocacy, and training for the Logistics & SCM sector.",
    bullets: [
      "Evaluated warehouse layout efficiency and performed comparative analysis of order picking methods",
      "Studied global shipping structures and Maritime Alliance models",
      "Mastered the Procure-to-Pay cycle; applied Weighted Scoring Models for warehouse site selection",
      "Conducted technical audit of a fully automated dairy plant for Cold Chain (Aavin)",
      "Analyzed Third-Party Logistics operations at CEVA Logistics",
      "Completed hands-on certifications in AR warehouse workflows and Material Handling Equipment",
      "Studied Integrated Materials Management and Multi-Echelon Inventory systems",
    ],
  },
  {
    id: 3,
    role: "Operations & Sales Intern",
    company: "L.I.T LOGISTICS SERVICES INDIA PVT LTD",
    period: "06/2025 – 07/2025",
    location: "Chennai, India",
    description:
      "Indian subsidiary of the German L.I.T. Group, providing international freight forwarding and end-to-end multimodal logistics solutions.",
    bullets: [
      "Supported client acquisition through cold calling and targeted email campaigns",
      "Maintained Excel-based client interaction logs and analyzed response patterns",
      "Contributed to improved branch visibility and lead pipeline development",
    ],
  },
  {
    id: 4,
    role: "Operations Intern",
    company: "RK COURIER & CARRGO SERVICES",
    period: "07/2023 – 07/2024",
    location: "Karur, India",
    description:
      "Domestic and international logistics provider offering express courier, air freight, and multimodal cargo movement solutions.",
    bullets: [
      "Streamlined Cargo Booking Management for domestic and international shipments",
      "Ensured 100% data entry accuracy across high-volume parcel bookings",
      "Monitored real-time tracking for Express and Time-Critical deliveries",
    ],
  },
  {
    id: 5,
    role: "Senior Assistant Intern",
    company: "FLIPKART",
    period: "06/2023 – 07/2023",
    location: "Coimbatore, India",
    description:
      "Fulfillment hub managing high-velocity regional distribution and inventory control.",
    bullets: [
      "Streamlined the Reverse Logistics cycle including Return-to-Origin processing and Quality Checks",
      "Managed damaged goods sorting and cataloging",
      "Optimized daily Picking, Packing, and Loading workflows to meet dispatch timelines",
    ],
  },
];

const EDUCATION: EducationEntry[] = [
  {
    degree: "MBA — Logistics & Supply Chain Management",
    institution: "KCT BUSINESS SCHOOL",
    location: "Coimbatore, India",
    period: "09/2024 – 04/2026",
    percentage: "89%",
  },
  {
    degree: "BBA — Logistics",
    institution: "SRI KRISHNA ARTS AND SCIENCE COLLEGE",
    location: "Coimbatore, India",
    period: "09/2021 – 05/2024",
    percentage: "80%",
  },
  {
    degree: "HSC (Class XII)",
    institution: "BHARANI VIDHYALAYA SR SEC SCHOOL (CBSE)",
    location: "Karur",
    period: "2021",
    percentage: "86%",
  },
  {
    degree: "SSLC (Class X)",
    institution: "SRI SANKARA VIDYALAYAA SR SEC SCHOOL",
    location: "Karur",
    period: "2019",
    percentage: "71%",
  },
];

const ACHIEVEMENTS: AchievementEntry[] = [
  {
    icon: <Award className="w-6 h-6" />,
    title: "University Silver Medalist — 1st Rank",
    detail:
      "BBA Logistics, Class of 2024 — Highest cumulative academic performance in the graduating cohort",
    accent: "amber",
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: "Mahatma Gandhi Merit Scholarship",
    detail:
      "Awarded for two consecutive years for academic excellence in MBA Logistics & SCM",
    accent: "coral",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Vice Chairman — BBA Logistics",
    detail:
      "Elected student leader responsible for coordinating department activities and representing student interests",
    accent: "amber",
  },
  {
    icon: <Mic className="w-6 h-6" />,
    title: "Master of Ceremony & Event Organizer",
    detail:
      "Spearheaded planning and execution of a specialized industry event; managed public speaking and guest relations",
    accent: "coral",
  },
  {
    icon: <Trophy className="w-6 h-6" />,
    title: "Team Captain — CBSE Cluster VI Basketball",
    detail:
      "Led a competitive team through regional tournaments demonstrating leadership under pressure",
    accent: "amber",
  },
];

const SKILLS: SkillEntry[] = [
  { name: "Leadership", level: 90 },
  { name: "SCM", level: 88 },
  { name: "Time Management", level: 88 },
  { name: "MS Excel/Office", level: 85 },
  { name: "Team Coordination", level: 85 },
  { name: "Presentation", level: 82 },
  { name: "MS PowerPoint", level: 80 },
  { name: "Cold Calling", level: 75 },
  { name: "Power BI", level: 70 },
];

const CERTIFICATIONS: CertEntry[] = [
  {
    title: "Logistics Literacy Program",
    issuer: "Logistics Sector Skill Council / Redington",
    detail:
      "Industry 4.0 standards; AR/VR simulation for warehouse & truck management",
  },
  {
    title: "Six Sigma White Belt",
    issuer: "IASSC / Industry Certification",
    detail:
      "Process improvement methodologies, operational waste reduction, quality management",
  },
  {
    title: "Excel Supply Chain Analysis: Solving Procurement Problems",
    issuer: "LinkedIn Learning",
    detail:
      "Excel for procurement analysis, vendor evaluation, and spend management",
  },
  {
    title: "Supply Chain Management Fundamentals",
    issuer: "Blue Ocean Academy",
    detail: "Comprehensive study of end-to-end supply chain operations",
  },
  {
    title: "Customer Success Fundamentals",
    issuer: "Industry Certification",
    detail:
      "Training in client relationship management and customer success strategies",
  },
  {
    title: "Cold Chain Immunization Training",
    issuer: "AGORA / UNICEF",
    detail:
      "Specialized training in logistics, storage, and distribution of temperature-sensitive medical supplies and vaccine cold chains",
  },
  {
    title: "Data Analytics Overview — Power BI, SQL, Python, ERP",
    issuer: "Technical Certification Body",
    detail:
      "Power BI, SQL, Python, and ERP system basics for supply chain data modeling and reporting",
  },
];

// ─── Hero Canvas ──────────────────────────────────────────────────────────────

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const nodesRef = useRef<Node[]>([]);

  const colors = [
    "#1B4A6B",
    "#2F5E7A",
    "#F2B233",
    "#F26B4C",
    "#2F5E7A",
    "#1B4A6B",
    "#F2B233",
  ];

  const initNodes = useCallback((w: number, h: number) => {
    nodesRef.current = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: i < 6 ? 7 : i < 14 ? 5 : 3.5,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initNodes(canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      const nodes = nodesRef.current;

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(47, 94, 122, ${0.18 * (1 - dist / 160)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = `${node.color}CC`;
        ctx.fill();

        // Update position
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > w) node.vx *= -1;
        if (node.y < 0 || node.y > h) node.vy *= -1;
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [initNodes]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.7 }}
    />
  );
}

// ─── Circular Progress Ring ────────────────────────────────────────────────────

function SkillRing({
  name,
  level,
  delay = 0,
}: { name: string; level: number; delay?: number }) {
  const circleRef = useRef<SVGCircleElement>(null);
  const [animated, setAnimated] = useState(false);
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (level / 100) * circumference;

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setTimeout(() => setAnimated(true), delay);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animated, delay]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg
          className="w-24 h-24 -rotate-90"
          viewBox="0 0 100 100"
          role="img"
          aria-label="Skill progress ring"
        >
          {/* Track */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="oklch(0.88 0.012 220)"
            strokeWidth="8"
          />
          {/* Fill */}
          <circle
            ref={circleRef}
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="url(#ringGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={animated ? dashOffset : circumference}
            style={{
              transition: `stroke-dashoffset 1.2s ease-out ${delay}ms`,
            }}
          />
          <defs>
            <linearGradient id="ringGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F2B233" />
              <stop offset="100%" stopColor="#F26B4C" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="text-sm font-bold"
            style={{ color: "oklch(0.22 0.045 220)" }}
          >
            {level}%
          </span>
        </div>
      </div>
      <span
        className="text-xs font-semibold text-center leading-tight"
        style={{ color: "oklch(0.22 0.045 220)" }}
      >
        {name}
      </span>
    </div>
  );
}

// ─── Fade Section ─────────────────────────────────────────────────────────────

function FadeSection({
  children,
  className = "",
  id,
}: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} id={id} className={`fade-in-section ${className}`}>
      {children}
    </div>
  );
}

// ─── Section Heading ──────────────────────────────────────────────────────────

function SectionHeading({
  children,
  subtitle,
}: { children: React.ReactNode; subtitle?: string }) {
  return (
    <div className="text-center mb-12">
      <h2
        className="text-3xl md:text-4xl font-bold uppercase tracking-widest mb-3"
        style={{ color: "oklch(0.22 0.045 220)" }}
      >
        {children}
      </h2>
      <div className="flex items-center justify-center gap-3">
        <div
          className="h-px w-12 bg-amber-300"
          style={{ background: "oklch(0.80 0.15 75)" }}
        />
        <div
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: "oklch(0.68 0.16 35)" }}
        />
        <div
          className="h-px w-12"
          style={{ background: "oklch(0.80 0.15 75)" }}
        />
      </div>
      {subtitle && (
        <p className="mt-4 text-base" style={{ color: "oklch(0.48 0.03 220)" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [expandedExp, setExpandedExp] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const navLinks = [
    { label: "Home", id: "hero" },
    { label: "Experience", id: "experience" },
    { label: "Skills", id: "skills" },
    { label: "Achievements", id: "achievements" },
    { label: "Certifications", id: "certifications" },
    { label: "Contact", id: "footer" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <div
      className="min-h-screen"
      style={{
        background: "oklch(0.973 0.006 220)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* ── HEADER ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: "#ffffff",
          boxShadow: scrolled
            ? "0 1px 20px oklch(0.22 0.045 220 / 0.1)"
            : "0 1px 4px oklch(0.22 0.045 220 / 0.05)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* Brand */}
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="text-left"
            data-ocid="nav.link"
          >
            <div
              className="font-black text-lg tracking-widest uppercase leading-none"
              style={{ color: "oklch(0.22 0.045 220)" }}
            >
              S. SAI HARIINE
            </div>
            <div
              className="text-xs font-medium tracking-wider"
              style={{ color: "oklch(0.43 0.07 218)" }}
            >
              | MBA LOGISTICS &amp; SCM
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="nav-link text-sm font-semibold tracking-wide transition-colors"
                style={{ color: "oklch(0.22 0.045 220)" }}
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollTo("footer")}
              className="ml-2 px-5 py-2 rounded-full text-sm font-bold text-white transition-all hover:scale-105"
              style={{ background: "oklch(0.22 0.045 220)" }}
              data-ocid="nav.primary_button"
            >
              Connect
            </button>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? (
              <X
                className="w-5 h-5"
                style={{ color: "oklch(0.22 0.045 220)" }}
              />
            ) : (
              <Menu
                className="w-5 h-5"
                style={{ color: "oklch(0.22 0.045 220)" }}
              />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t"
              style={{
                borderColor: "oklch(0.88 0.012 220)",
                background: "#fff",
              }}
            >
              <div className="flex flex-col px-4 py-4 gap-3">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="text-left py-2 text-sm font-semibold border-b"
                    style={{
                      color: "oklch(0.22 0.045 220)",
                      borderColor: "oklch(0.94 0.008 220)",
                    }}
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
        style={{ background: "oklch(0.975 0.006 220)" }}
      >
        <HeroCanvas />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div
              className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase"
              style={{
                background: "oklch(0.43 0.07 218 / 0.12)",
                color: "oklch(0.43 0.07 218)",
              }}
            >
              Portfolio · Dynamic Precision
            </div>

            <h1
              className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight leading-none mb-4"
              style={{ color: "oklch(0.22 0.045 220)" }}
            >
              S. SAI
              <br />
              <span className="gradient-text">HARIINE</span>
            </h1>

            <p
              className="text-sm sm:text-base md:text-lg font-semibold tracking-[0.25em] uppercase mb-4"
              style={{ color: "oklch(0.43 0.07 218)" }}
            >
              MBA Logistics &amp; Supply Chain Management
            </p>

            <p
              className="text-base sm:text-lg font-medium mb-10 italic"
              style={{ color: "oklch(0.48 0.03 220)" }}
            >
              Analytical Strategist &nbsp;·&nbsp; Dynamic Leader &nbsp;·&nbsp;
              Precision Executor
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                type="button"
                onClick={() => scrollTo("experience")}
                className="px-8 py-3.5 rounded-full font-bold text-white text-sm tracking-wide transition-all hover:scale-105 hover:shadow-lg"
                style={{ background: "oklch(0.22 0.045 220)" }}
                data-ocid="hero.primary_button"
              >
                VIEW EXPERIENCE
              </button>
              <button
                type="button"
                onClick={() => scrollTo("footer")}
                className="px-8 py-3.5 rounded-full font-bold text-sm tracking-wide border-2 transition-all hover:scale-105"
                style={{
                  borderColor: "oklch(0.68 0.16 35)",
                  color: "oklch(0.68 0.16 35)",
                  background: "transparent",
                }}
                data-ocid="hero.secondary_button"
              >
                GET IN TOUCH
              </button>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
          >
            <ChevronDown
              className="w-6 h-6"
              style={{ color: "oklch(0.43 0.07 218 / 0.5)" }}
            />
          </motion.div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        {/* ── SUMMARY ── */}
        <FadeSection id="summary">
          <SectionHeading subtitle="The Optimizer">
            Professional Summary
          </SectionHeading>
          <div
            className="max-w-3xl mx-auto rounded-2xl p-8 md:p-10 text-center relative overflow-hidden"
            style={{
              background: "#ffffff",
              boxShadow: "0 4px 24px oklch(0.22 0.045 220 / 0.08)",
            }}
          >
            {/* Decorative corner */}
            <div
              className="absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-10"
              style={{ background: "oklch(0.80 0.15 75)" }}
            />
            <div
              className="absolute bottom-0 left-0 w-20 h-20 rounded-tr-full opacity-10"
              style={{ background: "oklch(0.68 0.16 35)" }}
            />
            <p
              className="text-lg md:text-xl font-medium leading-relaxed relative z-10"
              style={{ color: "oklch(0.30 0.03 220)" }}
            >
              I am a diligent quick learner with strong communication skills,
              ready to excel and broaden my skill set while contributing
              effectively to the teams and organisations I work with.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {[
                "Six Sigma",
                "Supply Chain Analytics",
                "Weighted Scoring",
                "Cold Chain",
                "AR/VR Warehouse",
                "Power BI",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "oklch(0.22 0.045 220 / 0.08)",
                    color: "oklch(0.22 0.045 220)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </FadeSection>

        {/* ── EXPERIENCE ── */}
        <FadeSection id="experience">
          <SectionHeading subtitle="Professional Journey">
            Experience
          </SectionHeading>
          <div
            className="rounded-2xl p-6 md:p-10"
            style={{
              background: "#ffffff",
              boxShadow: "0 4px 24px oklch(0.22 0.045 220 / 0.08)",
            }}
          >
            <div className="relative">
              {/* Timeline line */}
              <div
                className="absolute left-4 top-2 bottom-2 w-0.5"
                style={{ background: "oklch(0.43 0.07 218 / 0.25)" }}
              />

              <div className="space-y-0">
                {EXPERIENCES.map((exp, idx) => (
                  <div
                    key={exp.id}
                    className="relative pl-12"
                    data-ocid={`experience.item.${idx + 1}`}
                  >
                    {/* Dot */}
                    <div
                      className="timeline-dot absolute left-2 top-6 w-4 h-4 -translate-x-1/2 rounded-full border-2 border-white z-10"
                      style={{
                        background: "oklch(0.43 0.07 218)",
                        boxShadow: "0 0 0 3px oklch(0.43 0.07 218 / 0.2)",
                      }}
                    />

                    {/* Card */}
                    <button
                      type="button"
                      className="w-full text-left rounded-xl p-5 mb-3 transition-all duration-200"
                      style={{
                        background:
                          expandedExp === exp.id
                            ? "oklch(0.22 0.045 220 / 0.04)"
                            : "transparent",
                        border: `1.5px solid ${expandedExp === exp.id ? "oklch(0.43 0.07 218 / 0.3)" : "transparent"}`,
                      }}
                      onClick={() =>
                        setExpandedExp(expandedExp === exp.id ? null : exp.id)
                      }
                      data-ocid={`experience.panel.${idx + 1}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span
                              className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                              style={{
                                background: "oklch(0.80 0.15 75 / 0.15)",
                                color: "oklch(0.50 0.12 75)",
                              }}
                            >
                              {exp.period}
                            </span>
                            <span
                              className="text-xs font-medium"
                              style={{ color: "oklch(0.55 0.05 220)" }}
                            >
                              📍 {exp.location}
                            </span>
                          </div>
                          <h3
                            className="text-base font-bold"
                            style={{ color: "oklch(0.22 0.045 220)" }}
                          >
                            {exp.role}
                          </h3>
                          <p
                            className="text-sm font-semibold"
                            style={{ color: "oklch(0.43 0.07 218)" }}
                          >
                            {exp.company}
                          </p>
                          <p
                            className="text-xs mt-1"
                            style={{ color: "oklch(0.55 0.03 220)" }}
                          >
                            {exp.description}
                          </p>
                        </div>
                        <ChevronDown
                          className="w-4 h-4 flex-shrink-0 mt-1 transition-transform duration-200"
                          style={{
                            color: "oklch(0.43 0.07 218)",
                            transform:
                              expandedExp === exp.id
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                          }}
                        />
                      </div>

                      {/* Expanded bullets */}
                      <AnimatePresence>
                        {expandedExp === exp.id && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="mt-4 space-y-2 overflow-hidden"
                          >
                            {exp.bullets.map((b) => (
                              <li
                                key={b.slice(0, 40)}
                                className="flex gap-2 text-sm"
                                style={{ color: "oklch(0.32 0.03 220)" }}
                              >
                                <span
                                  className="mt-1.5 w-1.5 h-1.5 flex-shrink-0 rounded-full"
                                  style={{ background: "oklch(0.68 0.16 35)" }}
                                />
                                {b}
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeSection>

        {/* ── EDUCATION ── */}
        <FadeSection id="education">
          <SectionHeading subtitle="Academic Foundation">
            Education
          </SectionHeading>
          <div className="grid gap-4 md:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <div
                key={edu.institution}
                className="card-lift rounded-2xl p-6 relative overflow-hidden"
                style={{
                  background: "#ffffff",
                  boxShadow: "0 4px 20px oklch(0.22 0.045 220 / 0.07)",
                }}
                data-ocid={`education.item.${idx + 1}`}
              >
                {/* Accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                  style={{
                    background:
                      idx % 2 === 0
                        ? "oklch(0.80 0.15 75)"
                        : "oklch(0.68 0.16 35)",
                  }}
                />
                <div className="flex justify-between items-start">
                  <div className="flex-1 pr-3">
                    <h3
                      className="font-bold text-sm mb-0.5"
                      style={{ color: "oklch(0.22 0.045 220)" }}
                    >
                      {edu.degree}
                    </h3>
                    <p
                      className="text-xs font-semibold mb-1"
                      style={{ color: "oklch(0.43 0.07 218)" }}
                    >
                      {edu.institution}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "oklch(0.55 0.03 220)" }}
                    >
                      {edu.location} &middot; {edu.period}
                    </p>
                  </div>
                  <div
                    className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center font-black text-sm"
                    style={{
                      background:
                        idx % 2 === 0
                          ? "oklch(0.80 0.15 75 / 0.15)"
                          : "oklch(0.68 0.16 35 / 0.12)",
                      color:
                        idx % 2 === 0
                          ? "oklch(0.50 0.12 75)"
                          : "oklch(0.68 0.16 35)",
                    }}
                  >
                    {edu.percentage}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeSection>

        {/* ── ACHIEVEMENTS ── */}
        <FadeSection id="achievements">
          <SectionHeading subtitle="Milestones & Recognition">
            Key Achievements
          </SectionHeading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((ach, idx) => (
              <div
                key={ach.title}
                className="card-lift rounded-2xl p-6 relative overflow-hidden flex flex-col"
                style={{
                  background: "#ffffff",
                  boxShadow: "0 4px 20px oklch(0.22 0.045 220 / 0.07)",
                }}
                data-ocid={`achievements.item.${idx + 1}`}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl"
                  style={{
                    background:
                      ach.accent === "amber"
                        ? "oklch(0.80 0.15 75)"
                        : "oklch(0.68 0.16 35)",
                  }}
                />
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 flex-shrink-0"
                  style={{
                    background:
                      ach.accent === "amber"
                        ? "oklch(0.80 0.15 75 / 0.15)"
                        : "oklch(0.68 0.16 35 / 0.12)",
                    color:
                      ach.accent === "amber"
                        ? "oklch(0.50 0.12 75)"
                        : "oklch(0.68 0.16 35)",
                  }}
                >
                  {ach.icon}
                </div>
                <h3
                  className="font-bold text-sm mb-2 leading-snug"
                  style={{ color: "oklch(0.22 0.045 220)" }}
                >
                  {ach.title}
                </h3>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "oklch(0.48 0.03 220)" }}
                >
                  {ach.detail}
                </p>
              </div>
            ))}
          </div>
        </FadeSection>

        {/* ── SKILLS ── */}
        <FadeSection id="skills">
          <SectionHeading subtitle="Core Competencies">
            Skills &amp; Expertise
          </SectionHeading>
          <div
            className="rounded-2xl p-8 md:p-12"
            style={{
              background: "#ffffff",
              boxShadow: "0 4px 24px oklch(0.22 0.045 220 / 0.08)",
            }}
          >
            <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-9 gap-8 justify-items-center">
              {SKILLS.map((skill, idx) => (
                <SkillRing
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={idx * 80}
                />
              ))}
            </div>

            {/* Languages */}
            <div
              className="mt-10 pt-8"
              style={{ borderTop: "1px solid oklch(0.88 0.012 220)" }}
            >
              <h3
                className="text-center text-sm font-bold uppercase tracking-widest mb-5"
                style={{ color: "oklch(0.43 0.07 218)" }}
              >
                Languages
              </h3>
              <div className="flex justify-center gap-6">
                {["English (Native)", "Tamil (Native)"].map((lang) => (
                  <div
                    key={lang}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
                    style={{
                      background: "oklch(0.22 0.045 220 / 0.06)",
                      color: "oklch(0.22 0.045 220)",
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: "oklch(0.80 0.15 75)" }}
                    />
                    {lang}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeSection>

        {/* ── CERTIFICATIONS ── */}
        <FadeSection id="certifications">
          <SectionHeading subtitle="Continuous Learning">
            Certifications
          </SectionHeading>
          <div className="grid gap-4 md:grid-cols-2">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.title}
                className="card-lift flex gap-4 rounded-xl p-5"
                style={{
                  background: "#ffffff",
                  boxShadow: "0 2px 16px oklch(0.22 0.045 220 / 0.07)",
                  border: "1px solid oklch(0.88 0.012 220)",
                }}
                data-ocid={`certifications.item.${idx + 1}`}
              >
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-sm font-black"
                  style={{
                    background:
                      idx % 2 === 0
                        ? "oklch(0.80 0.15 75 / 0.15)"
                        : "oklch(0.68 0.16 35 / 0.12)",
                    color:
                      idx % 2 === 0
                        ? "oklch(0.50 0.12 75)"
                        : "oklch(0.68 0.16 35)",
                  }}
                >
                  {idx + 1}
                </div>
                <div>
                  <h3
                    className="font-bold text-sm mb-0.5"
                    style={{ color: "oklch(0.22 0.045 220)" }}
                  >
                    {cert.title}
                  </h3>
                  <p
                    className="text-xs font-semibold mb-1"
                    style={{ color: "oklch(0.43 0.07 218)" }}
                  >
                    {cert.issuer}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.55 0.03 220)" }}
                  >
                    {cert.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeSection>

        {/* ── INTERESTS ── */}
        <FadeSection id="interests">
          <SectionHeading subtitle="Beyond the Office">
            Personal Interests
          </SectionHeading>
          <div className="grid gap-5 sm:grid-cols-3">
            {/* Leadership & Sports */}
            <div
              className="card-lift rounded-2xl p-7 text-center"
              style={{
                background: "#ffffff",
                boxShadow: "0 4px 20px oklch(0.22 0.045 220 / 0.07)",
              }}
              data-ocid="interests.item.1"
            >
              <div
                className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(0.80 0.15 75 / 0.15)" }}
              >
                <svg
                  viewBox="0 0 40 40"
                  className="w-8 h-8"
                  fill="none"
                  stroke="oklch(0.50 0.12 75)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  role="img"
                  aria-label="Sports leadership icon"
                >
                  <circle cx="20" cy="8" r="4" />
                  <path d="M20 14v12M14 18h12M14 34l6-8M26 34l-6-8" />
                </svg>
              </div>
              <h3
                className="font-bold text-sm mb-2"
                style={{ color: "oklch(0.22 0.045 220)" }}
              >
                Leadership &amp; Sports
              </h3>
              <p className="text-xs" style={{ color: "oklch(0.48 0.03 220)" }}>
                Basketball Team Captain &middot; Regional tournaments &middot;
                Team coordination under pressure
              </p>
            </div>

            {/* Games & Strategy */}
            <div
              className="card-lift rounded-2xl p-7 text-center"
              style={{
                background: "#ffffff",
                boxShadow: "0 4px 20px oklch(0.22 0.045 220 / 0.07)",
              }}
              data-ocid="interests.item.2"
            >
              <div
                className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(0.68 0.16 35 / 0.12)" }}
              >
                <svg
                  viewBox="0 0 40 40"
                  className="w-8 h-8"
                  fill="none"
                  stroke="oklch(0.68 0.16 35)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  role="img"
                  aria-label="Strategy games icon"
                >
                  <rect x="4" y="4" width="32" height="32" rx="3" />
                  <path d="M4 14h32M4 26h32M14 4v32M26 4v32" />
                  <circle cx="9" cy="9" r="2" fill="oklch(0.68 0.16 35)" />
                  <circle cx="31" cy="31" r="2" fill="oklch(0.68 0.16 35)" />
                </svg>
              </div>
              <h3
                className="font-bold text-sm mb-2"
                style={{ color: "oklch(0.22 0.045 220)" }}
              >
                Games &amp; Strategy
              </h3>
              <p className="text-xs" style={{ color: "oklch(0.48 0.03 220)" }}>
                Chess &middot; Carrom &middot; Throwball &middot; Badminton
                &mdash; analytical thinking through competitive play
              </p>
            </div>

            {/* Arts & Wellness */}
            <div
              className="card-lift rounded-2xl p-7 text-center"
              style={{
                background: "#ffffff",
                boxShadow: "0 4px 20px oklch(0.22 0.045 220 / 0.07)",
              }}
              data-ocid="interests.item.3"
            >
              <div
                className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(0.43 0.07 218 / 0.12)" }}
              >
                <svg
                  viewBox="0 0 40 40"
                  className="w-8 h-8"
                  fill="none"
                  stroke="oklch(0.43 0.07 218)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  role="img"
                  aria-label="Arts and wellness icon"
                >
                  <path d="M20 6c-2 4-8 6-8 12s4 8 8 8 8-2 8-8-6-8-8-12z" />
                  <path d="M14 32c0-2 2.5-4 6-4s6 2 6 4" />
                  <path d="M8 22c-2-1-3-3-2-5M32 22c2-1 3-3 2-5" />
                </svg>
              </div>
              <h3
                className="font-bold text-sm mb-2"
                style={{ color: "oklch(0.22 0.045 220)" }}
              >
                Arts, Performance &amp; Wellness
              </h3>
              <p className="text-xs" style={{ color: "oklch(0.48 0.03 220)" }}>
                Bharatanatyam classical dance &middot; Drawing &middot; Yoga —
                discipline and creative expression
              </p>
            </div>
          </div>
        </FadeSection>
      </main>

      {/* ── FOOTER ── */}
      <footer id="footer" style={{ background: "oklch(0.19 0.045 218)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid gap-10 md:grid-cols-3">
            {/* Contact */}
            <div>
              <h3
                className="text-xs font-bold uppercase tracking-widest mb-5"
                style={{ color: "oklch(0.80 0.15 75)" }}
              >
                Contact
              </h3>
              <ul className="space-y-3">
                <li
                  className="flex items-center gap-3 text-sm"
                  style={{ color: "oklch(0.82 0.01 220)" }}
                >
                  <Phone
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: "oklch(0.80 0.15 75)" }}
                  />
                  <a
                    href="tel:8778338500"
                    className="hover:text-white transition-colors"
                  >
                    8778338500
                  </a>
                </li>
                <li
                  className="flex items-center gap-3 text-sm"
                  style={{ color: "oklch(0.82 0.01 220)" }}
                >
                  <Mail
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: "oklch(0.80 0.15 75)" }}
                  />
                  <a
                    href="mailto:hariine1308@gmail.com"
                    className="hover:text-white transition-colors break-all"
                  >
                    hariine1308@gmail.com
                  </a>
                </li>
                <li
                  className="flex items-center gap-3 text-sm"
                  style={{ color: "oklch(0.82 0.01 220)" }}
                >
                  <Linkedin
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: "oklch(0.80 0.15 75)" }}
                  />
                  <a
                    href="https://www.linkedin.com/in/sai-hariine-924998282"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-1"
                    data-ocid="footer.link"
                  >
                    linkedin.com/in/sai-hariine{" "}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li
                  className="flex items-start gap-3 text-sm"
                  style={{ color: "oklch(0.82 0.01 220)" }}
                >
                  <MapPin
                    className="w-4 h-4 flex-shrink-0 mt-0.5"
                    style={{ color: "oklch(0.80 0.15 75)" }}
                  />
                  <span>
                    NO 1, Srinivasa Puram,
                    <br />
                    Karur – 639001, Tamil Nadu
                  </span>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3
                className="text-xs font-bold uppercase tracking-widest mb-5"
                style={{ color: "oklch(0.80 0.15 75)" }}
              >
                Quick Links
              </h3>
              <ul className="space-y-2">
                {[
                  { label: "Home", id: "hero" },
                  { label: "Experience", id: "experience" },
                  { label: "Education", id: "education" },
                  { label: "Achievements", id: "achievements" },
                  { label: "Skills", id: "skills" },
                  { label: "Certifications", id: "certifications" },
                  { label: "Contact", id: "footer" },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className="text-sm transition-colors hover:text-white"
                      style={{ color: "oklch(0.72 0.02 220)" }}
                      data-ocid="footer.link"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brand */}
            <div>
              <h3
                className="text-xs font-bold uppercase tracking-widest mb-5"
                style={{ color: "oklch(0.80 0.15 75)" }}
              >
                Dynamic Precision
              </h3>
              <p
                className="font-black text-xl uppercase tracking-wider mb-2"
                style={{ color: "#ffffff" }}
              >
                S. SAI HARIINE
              </p>
              <p
                className="text-xs font-medium mb-4"
                style={{ color: "oklch(0.65 0.05 218)" }}
              >
                MBA Logistics &amp; SCM Portfolio
              </p>
              <p
                className="text-xs italic mb-6"
                style={{ color: "oklch(0.60 0.03 220)" }}
              >
                "Analytical Strategist. Dynamic Leader. Precision Executor."
              </p>
              <div
                className="h-px mb-6"
                style={{ background: "oklch(0.30 0.04 218)" }}
              />
              <p className="text-xs" style={{ color: "oklch(0.50 0.03 220)" }}>
                © {currentYear}. Built with ♥ using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors underline underline-offset-2"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
