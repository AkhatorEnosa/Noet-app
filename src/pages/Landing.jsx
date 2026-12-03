/* eslint-disable react/prop-types */
import { useContext, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import {
  AnimatePresence, motion, useMotionValue,
  // useReducedMotion
} from "framer-motion";
import GoogleIcon from "@mui/icons-material/Google";
import PushPinRoundedIcon from "@mui/icons-material/PushPinRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import WifiOffRoundedIcon from "@mui/icons-material/WifiOffRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DragIndicatorRoundedIcon from "@mui/icons-material/DragIndicatorRounded";
import ColorLensRoundedIcon from "@mui/icons-material/ColorLensRounded";
import FullscreenRoundedIcon from "@mui/icons-material/FullscreenRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import Logo from "../assets/logo.webp";
import LogoDark from "../assets/logo-dark.webp";
import useLogin from "../hooks/useLogin";
import { AppContext } from "../context/AppContext";
import { useTheme } from "../context/ThemeContext";

const EASE = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: i * 0.08 } }),
};

/* ---------- Small building blocks ---------- */

const PrimaryButton = ({ onClick, busy, children, className = "" }) => (
  <button
    onClick={onClick}
    disabled={busy}
    className={`group relative inline-flex items-center justify-center gap-3 rounded-full bg-[#1c1b19] dark:bg-[#e8e4da] px-7 py-4 text-[15px] font-medium text-[#f6f3ec] dark:text-[#16191b] shadow-[0_1px_0_rgba(255,255,255,0.15)_inset,0_12px_30px_-12px_rgba(28,27,25,0.6)] transition-all duration-200 hover:bg-[#255f6f] dark:hover:bg-[#7fc0cf] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#255f6f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f3ec] dark:focus-visible:ring-offset-[#16191b] disabled:opacity-70 ${className}`}
  >
    {busy ? (
      <span className="loading loading-spinner loading-sm" aria-label="Signing in" />
    ) : (
      <>
        <GoogleIcon sx={{ fontSize: 18 }} />
        <span>{children}</span>
        <ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </>
    )}
  </button>
);

const Eyebrow = ({ children }) => (
  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#255f6f] dark:text-[#7fc0cf]">{children}</p>
);

/* ---------- Hero product mock ---------- */

// const TYPED = "Call Mira about the venue next Friday at 3pm";

// const useTypewriter = (text, enabled) => {
//   const [out, setOut] = useState(enabled ? "" : text);
//   useEffect(() => {
//     if (!enabled) return;
//     let i = 0;
//     let pause = 0;
//     const id = setInterval(() => {
//       if (i <= text.length) {
//         setOut(text.slice(0, i));
//         i += 1;
//       } else if (pause < 40) {
//         pause += 1;
//       } else {
//         i = 0;
//         pause = 0;
//       }
//     }, 70);
//     return () => clearInterval(id);
//   }, [text, enabled]);
//   return out;
// };

const MockNote = ({ className = "", title, body, pinned, tag, style, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 24, rotate: 0 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9, ease: EASE, delay }}
    style={style}
    className={`rounded-2xl border p-4 shadow-[0_18px_40px_-24px_rgba(28,27,25,0.45)] ${className}`}
  >
    <div className="mb-2 flex items-start justify-between gap-2">
      <p className="font-bold text-lg leading-tight line-clamp-2">{title}</p>
      {pinned && <PushPinRoundedIcon sx={{ fontSize: 15 }} className="rotate-45 opacity-70" />}
    </div>
    <p className="text-[12.5px] leading-relaxed opacity-75">{body}</p>
    {tag && <p className="mt-3 font-mono text-[10px] uppercase tracking-widest opacity-50">{tag}</p>}
  </motion.div>
);

const HeroMock = () => {
  // const reduce = useReducedMotion();
  // const typed = useTypewriter(TYPED, !reduce);
  // const showChip = typed.length >= TYPED.indexOf("3pm") + 3;

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* App window */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: -1.5 }}
        transition={{ duration: 1, ease: EASE, delay: 0.25 }}
        className="relative rounded-[28px] border border-[#1c1b19]/10 dark:border-white/10 bg-white/80 dark:bg-[#1f2427]/90 p-4 sm:p-5 shadow-[0_40px_80px_-40px_rgba(28,27,25,0.55)] backdrop-blur"
      >
        {/* <div className="mb-4 flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e0a36a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9cfb8] dark:bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9cfb8] dark:bg-white/20" />
          <div className="ml-3 flex flex-1 items-center gap-2 rounded-full bg-[#f1ede4] dark:bg-white/5 px-3 py-1.5 text-[12px] text-[#1c1b19]/50 dark:text-white/40">
            <SearchRoundedIcon sx={{ fontSize: 14 }} /> Search your notes
          </div>
        </div> */}

        {/* Composer */}
        {/* <div className="mb-4 rounded-2xl border border-[#255f6f]/30 bg-[#fbfaf6] dark:bg-[#16191b] p-4">
          <p className="font-display text-[15px] font-semibold text-[#1c1b19] dark:text-[#e8e4da]">Wedding planning</p>
          <p className="mt-1 min-h-[40px] text-[13px] leading-relaxed text-[#1c1b19]/75 dark:text-[#e8e4da]/75">
            {typed}
            <span className="ml-[1px] inline-block h-[14px] w-[2px] translate-y-[2px] animate-pulse bg-[#255f6f] dark:bg-[#7fc0cf]" />
          </p>
          <div className="mt-3 flex min-h-[30px] items-center justify-between">
            <AnimatePresence>
              {(showChip || reduce) && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.85, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#255f6f] px-3 py-1 text-[11px] font-medium text-white"
                >
                  <CalendarMonthRoundedIcon sx={{ fontSize: 13 }} /> Fri, 3:00 PM · Add to Google Calendar
                </motion.span>
              )}
            </AnimatePresence>
            <div className="flex gap-1.5 text-[#1c1b19]/40 dark:text-white/40">
              <ColorLensRoundedIcon sx={{ fontSize: 16 }} />
              <FullscreenRoundedIcon sx={{ fontSize: 16 }} />
            </div>
          </div>
        </div> */}

        <div className="grid grid-cols-2 gap-3">
          <MockNote
            delay={0.55}
            pinned
            title="Reading list"
            body="Piranesi, The Overstory, Braiding Sweetgrass. Return library books by the 14th."
            tag="Pinned"
            className="border-[#e6d9b8] bg-[#fbf1d6] text-[#3d3420]"
          />
          <MockNote
            delay={0.65}
            title="Q3 retro"
            body="What slowed us down: unclear owners on the billing migration. Keep: Tuesday demos."
            tag="Shared · link"
            className="border-[#c9dfe4] bg-[#e3f0f2] text-[#1d3c44]"
          />
          <MockNote
            delay={0.75}
            title="Sourdough, attempt 4"
            body="78% hydration. Bulk 5h at 24°C. Less steam next time."
            className="border-[#e7d3cb] bg-[#f6e4dd] text-[#4a2a20]"
          />
          <MockNote
            delay={0.85}
            title="Gift ideas"
            body="Dad: film camera strap. Ada: the green fountain pen."
            tag="Private"
            className="border-[#1c1b19]/10 dark:border-white/10 bg-white dark:bg-[#262c30] text-[#1c1b19] dark:text-[#e8e4da]"
          />
        </div>
      </motion.div>

      {/* Floating callouts */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 1.1 }}
        className="absolute -right-2 sm:-right-8 -top-5 hidden xs:flex items-center gap-2 rounded-full border border-[#1c1b19]/10 dark:border-white/10 bg-[#f6f3ec] dark:bg-[#1f2427] px-3.5 py-2 text-[12px] text-[#1c1b19] dark:text-[#e8e4da] shadow-lg rotate-[3deg]"
      >
        <WifiOffRoundedIcon sx={{ fontSize: 14 }} className="text-[#255f6f] dark:text-[#7fc0cf]" />
        Still readable offline
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 1.25 }}
        className="absolute -left-3 sm:-left-10 bottom-10 hidden xs:flex items-center gap-2 rounded-full border border-[#1c1b19]/10 dark:border-white/10 bg-[#f6f3ec] dark:bg-[#1f2427] px-3.5 py-2 text-[12px] text-[#1c1b19] dark:text-[#e8e4da] shadow-lg -rotate-[4deg]"
      >
        <DragIndicatorRoundedIcon sx={{ fontSize: 14 }} className="text-[#255f6f] dark:text-[#7fc0cf]" />
        Drag to reorder
      </motion.div>
    </div>
  );
};

/* ---------- Content ---------- */

const FEATURES = [
  {
    icon: CalendarMonthRoundedIcon,
    title: "It notices the dates you write.",
    body: "Type “dentist Thursday at 10” and WroteNote spots it, then offers a one-tap Google Calendar event with the details filled in.",
    span: "md:col-span-4 md:row-span-2",
    feature: true,
  },
  {
    icon: PushPinRoundedIcon,
    title: "Pin what matters",
    body: "Keep the shopping list and the project brief at the top. Everything else stays tidy below.",
    span: "md:col-span-2",
  },
  {
    icon: SearchRoundedIcon,
    title: "Find it in a keystroke",
    body: "Search titles and content as you type, then sort by created, updated, privacy or your own order.",
    span: "md:col-span-2",
  },
  {
    icon: LinkRoundedIcon,
    title: "Share with a link",
    body: "Make a note public and send the link. Anyone can read it, no account needed.",
    span: "md:col-span-2",
  },
  {
    icon: LockRoundedIcon,
    title: "Private by default",
    body: "Your notes are yours. Only the ones you choose to share are ever visible to others.",
    span: "md:col-span-2",
  },
  {
    icon: WifiOffRoundedIcon,
    title: "Works on a bad connection",
    body: "Notes you've loaded stay readable on the train, on a plane, or when the Wi-Fi drops.",
    span: "md:col-span-2",
  },
];

const STEPS = [
  { n: "01", title: "Sign in with Google", body: "One tap. No new password, no setup screens." },
  { n: "02", title: "Write it down", body: "Title, body, a colour if you like. Up to 30,000 characters per note, with a fullscreen mode for long drafts." },
  { n: "03", title: "Come back to it", body: "Pin, search, reorder, share. Your notes are waiting on any device you sign in from." },
];

const FAQS = [
  { q: "Is WroteNote free?", a: "Yes. Sign in with your Google account and start writing. There's no trial or paid tier." },
  { q: "Where are my notes stored?", a: "In a secure cloud database tied to your Google account, so they sync across every device you sign in from." },
  { q: "Who can see my notes?", a: "Only you. A note becomes visible to others only when you make it public and share its link. You can make it private again at any time." },
  { q: "Does it work offline?", a: "Notes you've already loaded are cached on your device, so you can keep reading without a connection. Creating and editing needs you to be online." },
  { q: "How do date reminders work?", a: "WroteNote reads phrases like “next Friday at 3pm” or “June 12” in your notes and suggests a Google Calendar event, pre-filled with the context from your note." },
];

const FaqItem = ({ q, a, open, onToggle, id }) => (
  <div className="border-b border-[#1c1b19]/10 dark:border-white/10">
    <h3>
      <button
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`faq-${id}`}
        className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-none"
      >
        <span className="font-display text-xl sm:text-2xl text-[#1c1b19] dark:text-[#e8e4da] group-hover:text-[#255f6f] dark:group-hover:text-[#7fc0cf] group-focus-visible:underline">{q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.3, ease: EASE }} className="shrink-0 text-[#255f6f] dark:text-[#7fc0cf]">
          <AddRoundedIcon />
        </motion.span>
      </button>
    </h3>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={`faq-${id}`}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="overflow-hidden"
        >
          <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-[#1c1b19]/70 dark:text-[#e8e4da]/70">{a}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

/* ---------- Page ---------- */

const Landing = () => {
  const { mutate, isPending } = useLogin();
  const { isLoading } = useSelector((state) => state.app);
  const { loggingIn, setLoggingIn } = useContext(AppContext);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const [openFaq, setOpenFaq] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const scrollRef = useRef(null);

  const progressScale = useMotionValue(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      setScrolled(el.scrollTop > 24);
      const max = el.scrollHeight - el.clientHeight;
      progressScale.set(max > 0 ? el.scrollTop / max : 0);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [isPending, isLoading, progressScale]);

  const handleSignIn = () => {
    setLoggingIn(true);
    mutate();
  };

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (isPending || isLoading) {
    return (
      <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#f6f3ec] dark:bg-[#16191b]">
        <motion.div animate={{ scale: [1, 1.05, 1], opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }} className="flex flex-col items-center">
          <img src={isDark ? LogoDark : Logo} alt="WroteNote" className="mb-6 w-24 opacity-80" />
          <div className="relative h-[1px] w-32 overflow-hidden bg-[#1c1b19]/15 dark:bg-white/15">
            <motion.div initial={{ x: "-100%" }} animate={{ x: "200%" }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute top-0 h-full w-1/2 bg-[#255f6f] dark:bg-[#7fc0cf]" />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={scrollRef} className="landing fixed inset-0 z-[80] overflow-y-auto overflow-x-hidden bg-[#f6f3ec] dark:bg-[#16191b] font-body text-[#1c1b19] dark:text-[#e8e4da] selection:bg-[#255f6f] selection:text-white">
      {/* grain */}
      <div aria-hidden className="landing-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.35] dark:opacity-[0.18] mix-blend-multiply dark:mix-blend-screen" />
      {/* soft ruled-paper lines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[1100px] opacity-60 dark:opacity-30"
        style={{
          backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent 39px, ${isDark ? "rgba(127,192,207,0.08)" : "rgba(37,95,111,0.09)"} 39px, ${isDark ? "rgba(127,192,207,0.08)" : "rgba(37,95,111,0.09)"} 40px)`,
          maskImage: "linear-gradient(to bottom, black 30%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute left-[7%] top-0 z-0 hidden h-[1000px] w-px bg-[#c9705a]/25 lg:block" style={{ maskImage: "linear-gradient(to bottom, black 40%, transparent)", WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent)" }} />

      {/* scroll progress */}
      <motion.div style={{ scaleX: progressScale }} className="fixed left-0 right-0 top-0 z-[90] h-[2px] origin-left bg-[#255f6f] dark:bg-[#7fc0cf]" />

      {/* NAV */}
      <header className={`sticky top-0 z-[85] transition-all duration-300 ${scrolled ? "border-b border-[#1c1b19]/10 dark:border-white/10 bg-[#f6f3ec]/80 dark:bg-[#16191b]/80 backdrop-blur-md" : "border-b border-transparent"}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" onClick={scrollTo("top")} aria-label="WroteNote home">
            <img src={Logo} alt="WroteNote" className="w-28 sm:w-32 dark:hidden" />
            <img src={LogoDark} alt="WroteNote" className="hidden w-28 sm:w-32 dark:block" />
          </a>
          <div className="hidden items-center gap-9 text-[14px] text-[#1c1b19]/70 dark:text-[#e8e4da]/70 md:flex">
            {[["features", "Features"], ["how", "How it works"], ["faq", "FAQ"]].map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={scrollTo(id)} className="relative hover:!text-[#255f6f] dark:!text-[#e8e4da]/80 !text-[#1c1b19]/80 dark:hover:!text-[#7fc0cf] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all hover:after:w-full !no-underline">
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#1c1b19]/70 dark:text-[#e8e4da]/80 hover:bg-[#1c1b19]/5 dark:hover:bg-white/10"
            >
              {isDark ? <LightModeRoundedIcon sx={{ fontSize: 19 }} /> : <DarkModeRoundedIcon sx={{ fontSize: 19 }} />}
            </button>
            <button
              onClick={handleSignIn}
              disabled={loggingIn}
              className="rounded-full border border-[#1c1b19]/15 dark:border-white/15 px-4 py-2 text-[14px] font-medium hover:border-[#1c1b19] dark:hover:border-white hover:bg-[#1c1b19] hover:text-[#f6f3ec] dark:hover:bg-[#e8e4da] dark:hover:text-[#16191b] disabled:opacity-60"
            >
              {loggingIn ? <span className="loading loading-spinner loading-xs" /> : "Sign in"}
            </button>
          </div>
        </nav>
      </header>

      <main id="top" className="relative z-[2]">
        {/* HERO */}
        <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 pb-24 pt-14 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-32 lg:pt-20">
          <div className="lg:col-span-6 lg:pl-[4%]">
            <motion.div initial="hidden" animate="show" variants={reveal} custom={0}>
              <Eyebrow>Free · Google sign-in · Syncs everywhere</Eyebrow>
            </motion.div>
            <motion.h1
              initial="hidden" animate="show" variants={reveal} custom={1}
              className="font-display mt-6 text-[clamp(3rem,7.2vw,6.4rem)] font-light leading-[0.95] tracking-[-0.03em]"
            >
              Write it down
              <br />
              <span className="relative inline-block italic text-[#255f6f] dark:text-[#7fc0cf]">
                before it&apos;s gone.
                <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-[#c9705a]/70">
                  <motion.path
                    d="M2 14 C 60 4, 120 18, 180 9 S 270 6, 298 11"
                    fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: EASE, delay: 0.9 }}
                  />
                </svg>
              </span>
            </motion.h1>
            <motion.p
              initial="hidden" animate="show" variants={reveal} custom={2}
              className="mt-8 max-w-[34rem] text-[18px] leading-relaxed text-[#1c1b19]/70 dark:text-[#e8e4da]/70"
            >
              WroteNote is a quiet place for the thoughts that show up at the wrong time. Capture them in seconds, pin the ones that matter, and let it catch the dates you mention so nothing slips.
            </motion.p>
            <motion.div initial="hidden" animate="show" variants={reveal} custom={3} className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <PrimaryButton onClick={handleSignIn} busy={loggingIn}>Start writing, free</PrimaryButton>
              <a href="#how" onClick={scrollTo("how")} className="group inline-flex items-center gap-2 text-[15px] font-medium hover:!text-[#255f6f] dark:!text-[#e8e4da]/80 !text-[#1c1b19]/80 dark:hover:!text-[#7fc0cf]">
                See how it works
                <span className="transition-transform group-hover:translate-y-0.5">↓</span>
              </a>
            </motion.div>
            <motion.ul initial="hidden" animate="show" variants={reveal} custom={4} className="mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#1c1b19]/45 dark:text-[#e8e4da]/45">
              <li>No credit card</li>
              <li aria-hidden>/</li>
              <li>Light &amp; dark</li>
              <li aria-hidden>/</li>
              <li>Phone, tablet, desktop</li>
            </motion.ul>
          </div>
          <div className="lg:col-span-6">
            <HeroMock />
          </div>
        </section>

        {/* MARQUEE */}
        <section aria-label="Highlights" className="relative overflow-hidden border-y border-[#1c1b19]/10 dark:border-white/10 bg-[#1c1b19] dark:bg-[#0f1213] py-5 text-[#f6f3ec]">
          <div className="landing-marquee flex w-max gap-12 whitespace-nowrap font-display text-2xl italic font-light">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-12" aria-hidden={k === 1}>
                {["Grocery lists", "Half-formed ideas", "Meeting notes", "Recipes that worked", "Book quotes", "Things to tell Mum", "Dream journals", "Gift ideas"].map((t) => (
                  <span key={t} className="flex items-center gap-12">
                    {t}
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c9705a]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-28 sm:px-8 lg:py-36">
          <div className="grid gap-10 lg:grid-cols-12">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={reveal} className="lg:col-span-5">
              <Eyebrow>What it does</Eyebrow>
              <h2 className="font-display mt-5 text-[clamp(2.3rem,4.6vw,3.8rem)] font-light leading-[1.02] tracking-[-0.02em]">
                Small tools that <em className="text-[#255f6f] dark:text-[#7fc0cf]">stay out of your way.</em>
              </h2>
            </motion.div>
            <motion.p initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={reveal} custom={1} className="self-end text-[17px] leading-relaxed text-[#1c1b19]/65 dark:text-[#e8e4da]/65 lg:col-span-5 lg:col-start-8">
              No folders to manage, no formatting toolbar to learn. Just a fast place to write, with a few smart touches where they actually help.
            </motion.p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-6">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.article
                  key={f.title}
                  initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} variants={reveal} custom={i * 0.15}
                  className={`group relative overflow-hidden rounded-[26px] border p-7 transition-colors duration-300 ${f.span} ${
                    f.feature
                      ? "border-[#255f6f]/20 bg-[#255f6f] text-[#f3efe6] dark:bg-[#1d4b57]"
                      : "border-[#1c1b19]/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] hover:bg-white dark:hover:bg-white/[0.06]"
                  }`}
                >
                  <div className={`mb-6 inline-flex h-11 w-11 items-center justify-center rounded-full ${f.feature ? "bg-white/15" : "bg-[#255f6f]/10 text-[#255f6f] dark:bg-[#7fc0cf]/10 dark:text-[#7fc0cf]"} transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105`}>
                    <Icon sx={{ fontSize: 21 }} />
                  </div>
                  <h3 className={`font-display ${f.feature ? "text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.05] font-light max-w-md" : "text-[22px] leading-tight"}`}>{f.title}</h3>
                  <p className={`mt-3 max-w-md text-[15px] leading-relaxed ${f.feature ? "text-white/75" : "text-[#1c1b19]/65 dark:text-[#e8e4da]/65"}`}>{f.body}</p>

                  {f.feature && (
                    <div className="mt-10 space-y-3">
                      {[
                        { text: "Pick up suit from tailor ", hl: "tomorrow at 5pm", chip: "Thu, 5:00 PM" },
                        { text: "Ada's recital is on ", hl: "March 22", chip: "Sat, Mar 22" },
                      ].map((r, k) => (
                        <motion.div
                          key={k}
                          initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: EASE, delay: 0.3 + k * 0.2 }}
                          className="flex flex-col gap-3 rounded-2xl bg-[#f6f3ec] p-4 text-[14px] text-[#1c1b19] sm:flex-row sm:items-center sm:justify-between"
                        >
                          <p>
                            {r.text}
                            <mark className="rounded bg-[#f0d7a5] px-1 text-inherit">{r.hl}</mark>
                          </p>
                          <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-[#1c1b19] px-3 py-1 text-[11px] font-medium text-white sm:self-auto">
                            <CalendarMonthRoundedIcon sx={{ fontSize: 13 }} /> {r.chip}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>

          {/* minor features strip */}
          <motion.ul initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} className="mt-8 flex flex-wrap gap-3 text-[14px]">
            {[
              [ColorLensRoundedIcon, "Colour-code notes"],
              [DragIndicatorRoundedIcon, "Drag to reorder"],
              [FullscreenRoundedIcon, "Fullscreen writing"],
              [DarkModeRoundedIcon, "Dark mode"],
            ].map(([Icon, label]) => (
              <li key={label} className="inline-flex items-center gap-2 rounded-full border border-[#1c1b19]/10 dark:border-white/10 px-4 py-2 text-[#1c1b19]/75 dark:text-[#e8e4da]/75">
                <Icon sx={{ fontSize: 16 }} className="text-[#255f6f] dark:text-[#7fc0cf]" /> {label}
              </li>
            ))}
          </motion.ul>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="scroll-mt-20 border-t border-[#1c1b19]/10 dark:border-white/10 bg-[#efeae0] dark:bg-[#1a1e20]">
          <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={reveal} className="max-w-2xl">
              <Eyebrow>How it works</Eyebrow>
              <h2 className="font-display mt-5 text-[clamp(2.3rem,4.6vw,3.8rem)] font-light leading-[1.02] tracking-[-0.02em]">
                From blank page to <em className="text-[#255f6f] dark:text-[#7fc0cf]">written down</em> in under ten seconds.
              </h2>
            </motion.div>

            <ol className="mt-20 grid gap-14 md:grid-cols-3 md:gap-8">
              {STEPS.map((s, i) => (
                <motion.li
                  key={s.n}
                  initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={reveal} custom={i}
                  className={`relative border-t border-[#1c1b19]/20 dark:border-white/20 pt-8 ${i === 1 ? "md:mt-16" : i === 2 ? "md:mt-32" : ""}`}
                >
                  <span className="font-display absolute -top-[0.62em] right-0 bg-[#efeae0] dark:bg-[#1a1e20] pl-4 text-[64px] font-light italic leading-none text-[#c9705a]/80">{s.n}</span>
                  <h3 className="font-display text-[26px] leading-tight">{s.title}</h3>
                  <p className="mt-3 max-w-xs text-[15.5px] leading-relaxed text-[#1c1b19]/65 dark:text-[#e8e4da]/65">{s.body}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* MANIFESTO */}
        <section className="mx-auto max-w-5xl px-5 py-28 text-left sm:px-8 lg:py-40">
          <motion.blockquote initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }} variants={reveal}>
            <p className="font-display text-[clamp(1.9rem,4.2vw,3.4rem)] font-light leading-[1.18] tracking-[-0.015em]">
              <span className="text-[#c9705a]">“</span>Most good ideas don&apos;t arrive at a desk. They show up in a queue, on a walk, halfway through a conversation.
              <span className="text-[#1c1b19]/40 dark:text-[#e8e4da]/40"> WroteNote is built for that moment: open, write, done.</span>
              <span className="text-[#c9705a]">”</span>
            </p>
            <footer className="mt-10 flex items-center gap-4">
              <span className="h-px w-12 bg-[#1c1b19]/30 dark:bg-white/30" />
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#1c1b19]/55 dark:text-[#e8e4da]/55">Why we made it</span>
            </footer>
          </motion.blockquote>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto grid max-w-7xl scroll-mt-20 gap-12 px-5 pb-28 sm:px-8 lg:grid-cols-12 lg:pb-36">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} className="lg:col-span-4">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2.3rem,4vw,3.4rem)] font-light leading-[1.02] tracking-[-0.02em]">The honest answers.</h2>
          </motion.div>
          <div className="border-t border-[#1c1b19]/10 dark:border-white/10 lg:col-span-7 lg:col-start-6">
            {FAQS.map((f, i) => (
              <FaqItem key={f.q} id={i} q={f.q} a={f.a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-3 pb-3 sm:px-5 sm:pb-5">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-[#1c1b19] dark:bg-[#0f1213] px-6 py-24 text-[#f6f3ec] sm:px-12 lg:py-32">
            <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#255f6f]/50 blur-[120px]" />
            <div aria-hidden className="pointer-events-none absolute -bottom-40 left-10 h-[360px] w-[360px] rounded-full bg-[#c9705a]/25 blur-[120px]" />
            <div className="relative grid items-end gap-12 lg:grid-cols-12">
              <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} className="font-display text-[clamp(2.6rem,6.5vw,5.6rem)] font-light leading-[0.98] tracking-[-0.03em] lg:col-span-8">
                Your next idea <br />
                <em className="text-[#7fc0cf]">deserves a place to land.</em>
              </motion.h2>
              <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} custom={1} className="lg:col-span-4 lg:justify-self-end">
                <button
                  onClick={handleSignIn}
                  disabled={loggingIn}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#f6f3ec] px-7 py-4 text-[15px] font-medium text-[#1c1b19] transition-all hover:-translate-y-0.5 hover:bg-[#7fc0cf] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7fc0cf] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c1b19] disabled:opacity-70"
                >
                  {loggingIn ? <span className="loading loading-spinner loading-sm" /> : (<><GoogleIcon sx={{ fontSize: 18 }} /> Continue with Google <ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></>)}
                </button>
                <p className="mt-4 text-[13px] text-white/50">Free forever. Takes one tap.</p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-[2] mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 text-[13px] text-[#1c1b19]/55 dark:text-[#e8e4da]/55 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-4">
          <img src={Logo} alt="WroteNote" className="w-24 opacity-80 dark:hidden" />
          <img src={LogoDark} alt="WroteNote" className="hidden w-24 opacity-80 dark:block" />
          <span>© {new Date().getFullYear()} WroteNote</span>
        </div>
        <div className="flex gap-6">
          <a href="#features" onClick={scrollTo("features")} className="hover:!text-[#255f6f] dark:!text-[#e8e4da]/80 !text-[#1c1b19]/80 dark:hover:!text-[#7fc0cf] !no-underline">Features</a>
          <a href="#faq" onClick={scrollTo("faq")} className="hover:!text-[#255f6f] dark:!text-[#e8e4da]/80 !text-[#1c1b19]/80 dark:hover:!text-[#7fc0cf] !no-underline">FAQ</a>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
