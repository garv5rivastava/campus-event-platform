// Home page hero: dark "stage" with a spotlight that follows the mouse,
// headline revealed line by line, search, and the 3D ticket stack.
import { useState } from "react";
import type { FormEvent, MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { Search } from "lucide-react";
import TicketStack from "./TicketStack";
import { useCanHover } from "../../hooks/useCanHover";

const HEADLINE = ["Your seat at", "every campus", "event."];

export default function Hero() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const canHover = useCanHover();

  // spotlight position in pixels inside the hero
  const lightX = useSpring(useMotionValue(900), { stiffness: 80, damping: 20 });
  const lightY = useSpring(useMotionValue(200), { stiffness: 80, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${lightX}px ${lightY}px, rgb(215 38 61 / 0.28), transparent 65%)`;

  function moveLight(e: MouseEvent<HTMLElement>) {
    if (!canHover) return;
    const box = e.currentTarget.getBoundingClientRect();
    lightX.set(e.clientX - box.left);
    lightY.set(e.clientY - box.top);
  }

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const text = query.trim();
    navigate(text ? `/events?q=${encodeURIComponent(text)}` : "/events");
  }

  return (
    <section
      className="relative -mt-16 overflow-hidden bg-ink-950 pt-16 text-white"
      onMouseMove={moveLight}
      aria-labelledby="hero-title"
    >
      {/* rows of seats, very faint */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 2.5px, transparent 3px)",
          backgroundSize: "24px 24px",
        }}
      />
      {/* stage spotlight */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />

      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pb-24 lg:pt-20">
        <div>
          <h1 id="hero-title" className="text-[3rem] font-extrabold leading-[0.98] sm:text-7xl lg:text-[5.4rem]">
            {HEADLINE.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-md text-lg leading-relaxed text-ink-300"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            Talks, fests and DJ nights at GLA University. Pick a seat or a zone, and walk in with a QR ticket.
          </motion.p>

          <motion.form
            onSubmit={handleSearch}
            role="search"
            className="mt-8 flex max-w-lg items-center gap-2 rounded-2xl bg-white/10 p-1.5 ring-1 ring-white/15 backdrop-blur focus-within:ring-white/40"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <label htmlFor="hero-search" className="sr-only">
              Search events
            </label>
            <Search className="ml-3 h-5 w-5 shrink-0 text-ink-300" aria-hidden />
            <input
              id="hero-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events, clubs or venues"
              className="h-11 min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-ink-400 focus:outline-none"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="h-11 shrink-0 rounded-xl bg-brand-500 px-5 text-sm font-bold text-white hover:bg-brand-600"
            >
              Search
            </motion.button>
          </motion.form>
        </div>

        <TicketStack />
      </div>
    </section>
  );
}
