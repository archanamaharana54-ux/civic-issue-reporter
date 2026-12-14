import { Link } from "react-router-dom";
import {
  House,
  LayoutGrid,
  Compass,
  Info,
  User,
  ArrowRight,
  ArrowDown,
  Camera,
  BookOpen,
  MapPin,
  Leaf,
  Users,
  Sparkles,
} from "lucide-react";
import CivicAILogo from "../components/CivicAILogo";
import NeonCity from "../components/NeonCity";
import FloatingIssueCard from "../components/FloatingIssueCard";
import { useAuth } from "../context/AuthContext";

const CARDS = [
  {
    icon: Camera,
    title: "Report Easily",
    text: "Click a photo & share the issue",
    bg: "linear-gradient(135deg, rgba(124,58,237,0.55), rgba(30,27,100,0.5))",
    iconCls: "text-fuchsia-400",
  },
  {
    icon: MapPin,
    title: "Track Progress",
    text: "Get real-time updates on your complaint",
    bg: "linear-gradient(135deg, rgba(37,99,235,0.45), rgba(30,27,100,0.5))",
    iconCls: "text-sky-400",
  },
  {
    icon: Leaf,
    title: "Build a Cleaner City",
    text: "Contribute to a smarter & greener city",
    bg: "linear-gradient(135deg, rgba(16,185,129,0.4), rgba(30,27,100,0.5))",
    iconCls: "text-green-400",
  },
  {
    icon: Users,
    title: "Stronger Community",
    text: "Together we make a difference",
    bg: "linear-gradient(135deg, rgba(217,119,6,0.35), rgba(30,27,100,0.5))",
    iconCls: "text-amber-400",
  },
];

const STARS =
  "radial-gradient(1.5px 1.5px at 12% 18%, #fff, transparent), radial-gradient(1px 1px at 33% 8%, #fff, transparent), radial-gradient(1.5px 1.5px at 62% 14%, #fff, transparent), radial-gradient(1px 1px at 78% 6%, #fff, transparent), radial-gradient(1px 1px at 90% 22%, #fff, transparent), radial-gradient(1px 1px at 48% 26%, #cbd5ff, transparent), radial-gradient(1px 1px at 5% 40%, #cbd5ff, transparent)";

const GRADIENT_BTN = "linear-gradient(90deg, #7c3aed, #4f46e5 55%, #06b6d4)";

export default function Landing() {
  const { user } = useAuth();
  const dashboardPath = user?.role === "staff" ? "/staff" : "/dashboard";
  const reportPath = user ? (user.role === "staff" ? "/staff" : "/report") : "/login";

  const NAV = [
    { label: "Home", icon: House, href: "#top", active: true },
    { label: "Features", icon: LayoutGrid, href: "#features" },
    { label: "Explore", icon: Compass, to: "/map" },
    { label: "About", icon: Info, href: "#about" },
    { label: user ? "Dashboard" : "Login", icon: User, to: user ? dashboardPath : "/login" },
  ];

  const navClass = (active) =>
    `flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white/90 hover:text-white ${
      active ? "border border-indigo-300/40 bg-[#3b2bd9]/70 text-white" : ""
    }`;

  return (
    <div id="top" className="bg-[#070b2a] text-white">
      {/* HERO */}
      <section
        className="relative isolate flex min-h-screen flex-col overflow-hidden"
        style={{
          backgroundImage: `${STARS}, radial-gradient(ellipse at 72% 28%, #4a2bb8 0%, transparent 55%), linear-gradient(180deg, #060a2e 0%, #0b0f4a 45%, #1a1470 75%, #2b1a8a 100%)`,
        }}
      >
        {/* Skyline (left side halka, right side tez) */}
        <NeonCity
          className="absolute inset-x-0 bottom-0 -z-10 h-[80%] w-full opacity-90"
          style={{
            maskImage: "linear-gradient(90deg, rgba(0,0,0,0.25) 0%, #000 50%)",
            WebkitMaskImage: "linear-gradient(90deg, rgba(0,0,0,0.25) 0%, #000 50%)",
          }}
        />

        {/* Glow wala arc */}
        <svg
          className="pointer-events-none absolute right-[2%] top-[6%] -z-10 hidden lg:block"
          width="560"
          height="260"
          viewBox="0 0 560 260"
          aria-hidden="true"
        >
          <path d="M10 250 C120 40 420 0 550 130" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.6" />
        </svg>

        {/* NAVBAR */}
        <header className="mx-auto w-full max-w-7xl px-4 pt-5">
          <div className="flex items-center justify-between rounded-full border border-indigo-400/30 bg-[#0d1240]/70 px-4 py-2 backdrop-blur">
            <div className="flex items-center gap-5">
              <CivicAILogo />
              <span className="hidden h-8 w-px bg-white/15 md:block" />
            </div>

            <nav className="hidden items-center gap-1 md:flex">
              {NAV.map(({ label, icon: Icon, href, to, active }) =>
                to ? (
                  <Link key={label} to={to} className={navClass(active)}>
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                ) : (
                  <a key={label} href={href} className={navClass(active)}>
                    <Icon className="h-4 w-4" />
                    {label}
                  </a>
                )
              )}
            </nav>

            <Link
              to={user ? dashboardPath : "/register"}
              className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(124,58,237,0.5)] hover:opacity-90"
              style={{ background: GRADIENT_BTN }}
            >
              {user ? "Go to Dashboard" : "Join the Change"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </header>

        {/* HERO TEXT */}
        <div className="mx-auto w-full max-w-7xl flex-1 px-6 pb-10 pt-14 sm:px-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-300/40 bg-[#0d1240]/60 px-4 py-2 text-sm">
              <Sparkles className="h-4 w-4 text-amber-300" />
              A Smarter City, A Cleaner Tomorrow
            </div>

            <h1 className="mt-7 text-6xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
              Report. Track.
              <br />
              <span className="relative inline-block">
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #a855f7, #6366f1 45%, #22d3ee)",
                  }}
                >
                  Resolve
                </span>
                <span className="text-cyan-300">.</span>
                <svg
                  className="absolute -bottom-3 left-0 w-3/4"
                  viewBox="0 0 300 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="ulGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#a855f7" />
                      <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M2 8 Q150 -2 298 8" stroke="url(#ulGrad)" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-xl leading-relaxed text-slate-300">
              Report civic issues like potholes, broken streetlights and garbage
              with a single photo.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to={reportPath}
                className="flex items-center gap-3 rounded-full px-8 py-4 font-semibold text-white shadow-[0_0_30px_rgba(124,58,237,0.55)] hover:opacity-90"
                style={{ background: GRADIENT_BTN }}
              >
                <Camera className="h-5 w-5" />
                Report an Issue
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#about"
                className="flex items-center gap-3 rounded-full border border-white/40 px-8 py-4 font-semibold text-white hover:bg-white/10"
              >
                <BookOpen className="h-5 w-5" />
                Know More
              </a>
            </div>

            <div className="mt-8 flex max-w-md items-center gap-4 text-sm text-slate-300">
              <span className="h-px flex-1 bg-white/25" />
              Together for a Better City
              <span className="h-px flex-1 bg-white/25" />
            </div>
          </div>
        </div>

        {/* Floating card (sirf badi screen par) */}
        <div className="pointer-events-none absolute right-[3%] top-[22%] z-10 hidden w-[36%] max-w-[470px] lg:block">
          <FloatingIssueCard />
        </div>

        {/* 4 GLASS CARDS */}
        <div id="features" className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CARDS.map(({ icon: Icon, title, text, bg, iconCls }) => (
              <div
                key={title}
                className="relative rounded-2xl border border-white/15 p-5 backdrop-blur"
                style={{ background: bg }}
              >
                <div className="flex items-start gap-4">
                  <Icon className={`h-12 w-12 shrink-0 ${iconCls}`} strokeWidth={1.6} />
                  <div className="pr-8">
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-slate-200">{text}</p>
                  </div>
                </div>
                <span className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Neeche ki wave aur scroll button */}
        <svg
          className="absolute inset-x-0 bottom-0 h-28 w-full"
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#d946ef" />
              <stop offset="0.45" stopColor="#6d28d9" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path
            d="M0 60 C240 -10 480 20 720 70 S1200 120 1440 40 L1440 140 L0 140 Z"
            fill="url(#waveGrad)"
            opacity="0.9"
          />
        </svg>
        <a
          href="#about"
          aria-label="Scroll down"
          className="absolute bottom-8 left-1/2 z-10 flex h-12 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-white/70 bg-[#0b1050]/80 hover:bg-[#0b1050]"
        >
          <ArrowDown className="h-4 w-4" />
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-3xl font-bold">Why Civic AI?</h2>
        <p className="mt-4 text-slate-300">
          Civic complaints often get lost with no follow-up. This app gives
          citizens visibility into what happens to their report, and gives
          authorities a prioritized, ward-wise view of what to fix first.
        </p>
        <Link
          to={user ? dashboardPath : "/register"}
          className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-semibold text-white shadow-[0_0_30px_rgba(124,58,237,0.45)] hover:opacity-90"
          style={{ background: GRADIENT_BTN }}
        >
          {user ? "Go to Dashboard" : "Join the Change"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="flex flex-col items-center border-t border-white/10 py-8 text-sm text-slate-400"
      >
        <CivicAILogo size={36} />
        <p className="mt-4">Civic AI, a full-stack project. Report. Track. Resolve.</p>
      </footer>
    </div>
  );
}