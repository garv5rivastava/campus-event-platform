// "From poster to gate" – a pinned section driven by scroll.
// The section is 3 screens tall; while you scroll through it, the phone stays fixed
// in view and plays the journey: find an event -> pick seats -> get scanned at the gate.
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { BadgeCheck, Search } from "lucide-react";
import FakeQr from "./FakeQr";
import { cn } from "../../utils/cn";

const STEPS = [
  { title: "Find an event", text: "Approved events only. Search by name or filter by category and date." },
  { title: "Pick seats or passes", text: "Seats for auditoriums, zones for grounds. The total updates as you pick." },
  { title: "Scan at the gate", text: "A volunteer scans your QR. The server checks it and marks it used, so it can't be reused." },
];

/* ---------- phone screens ---------- */

const EVENTS = [
  { title: "Garba under the lights", meta: "Sat, Central ground", color: "bg-ink-700" },
  { title: "Fest closing night", meta: "Sun, Main ground", color: "bg-gold-400" },
  { title: "Building for the next billion users", meta: "Fri, Main Auditorium", color: "bg-brand-500" },
];

function FindScreen() {
  return (
    <div className="p-4">
      <div className="flex items-center gap-2 rounded-xl bg-ink-100 px-3 py-2.5 text-sm text-ink-500">
        <Search className="h-4 w-4" /> garba
      </div>
      <p className="mt-4 text-xs font-bold text-ink-500">This week</p>
      <ul className="mt-2 space-y-2.5">
        {EVENTS.map((event, i) => (
          <motion.li
            key={event.title}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.1 }}
            className={cn("flex gap-3 rounded-xl p-2 ring-1 ring-ink-100", i === 0 && "ring-2 ring-brand-500")}
          >
            <div className={cn("h-14 w-14 shrink-0 rounded-lg", event.color)} />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink-900">{event.title}</p>
              <p className="text-xs text-ink-500">{event.meta}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

const MINI_BOOKED = new Set([2, 3, 9, 14, 20, 21]);
const MINI_PICKS = [16, 17];

// how many demo seats are picked at a given scroll position
function seatsPickedAt(v: number): number {
  return v < 0.45 ? 0 : v < 0.55 ? 1 : 2;
}

function BookScreen({ progress }: { progress: MotionValue<number> }) {
  // start from the current scroll position (the screen may appear mid-scroll), then follow it
  const [picked, setPicked] = useState(() => seatsPickedAt(progress.get()));
  useMotionValueEvent(progress, "change", (v) => setPicked(seatsPickedAt(v)));

  return (
    <div className="p-4">
      <p className="text-sm font-bold text-ink-900">Building for the next billion users</p>
      <p className="text-xs text-ink-500">Main Auditorium</p>
      <div className="mx-auto mt-4 h-1 w-3/4 rounded-full bg-ink-300" />
      <div className="mt-4 grid grid-cols-6 gap-1.5 px-2">
        {Array.from({ length: 30 }, (_, i) => {
          const isPicked = MINI_PICKS.slice(0, picked).includes(i);
          return (
            <motion.div
              key={i}
              animate={isPicked ? { scale: [1, 1.3, 1] } : { scale: 1 }}
              className={cn(
                "aspect-square rounded-t-md rounded-b-sm",
                MINI_BOOKED.has(i) ? "bg-ink-200" : isPicked ? "bg-brand-500" : "border-2 border-ink-300"
              )}
            />
          );
        })}
      </div>
      <div className="mt-5 flex items-center justify-between rounded-xl bg-ink-900 px-3 py-2.5 text-white">
        <span className="text-xs text-ink-300">{picked} seat{picked === 1 ? "" : "s"}</span>
        <span className="font-display text-lg font-bold">₹{picked * 199}</span>
      </div>
    </div>
  );
}

function GateScreen({ progress }: { progress: MotionValue<number> }) {
  const scanTop = useTransform(progress, [0.7, 0.9], ["0%", "100%"]);
  const [admitted, setAdmitted] = useState(() => progress.get() > 0.9);
  useMotionValueEvent(progress, "change", (v) => setAdmitted(v > 0.9));

  return (
    <div className="flex h-full flex-col items-center p-4">
      <p className="self-start text-sm font-bold text-ink-900">Your ticket</p>
      <p className="self-start text-xs text-ink-500">Row C, seats 5 and 6</p>
      <div className="relative mt-5 h-40 w-40 overflow-hidden rounded-xl p-2 ring-1 ring-ink-200">
        <FakeQr seed={7} />
        {!admitted && (
          <motion.div
            className="absolute inset-x-0 h-1 bg-brand-500 shadow-[0_0_16px_4px_rgb(215_38_61_/_0.5)]"
            style={{ top: scanTop }}
          />
        )}
      </div>
      <AnimatePresence>
        {admitted ? (
          <motion.div
            key="ok"
            initial={{ scale: 0.4, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
            className="mt-5 flex items-center gap-2 rounded-xl bg-success-600 px-4 py-2.5 font-display text-lg font-bold text-white"
          >
            <BadgeCheck className="h-5 w-5" /> Admitted
          </motion.div>
        ) : (
          <motion.p key="scan" exit={{ opacity: 0 }} className="mt-5 text-sm font-semibold text-ink-500">
            Scanning at Gate 2...
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- section ---------- */

export default function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const [step, setStep] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStep(v < 0.33 ? 0 : v < 0.66 ? 1 : 2);
  });

  const phoneRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 0, 4]);

  return (
    <section ref={sectionRef} className="relative h-[300vh] bg-ink-900 text-white" aria-labelledby="story-title">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <h2 id="story-title" className="text-3xl font-extrabold sm:text-5xl lg:text-6xl">
              From poster to gate.
            </h2>

            <ol className="mt-6 space-y-1 sm:mt-10">
              {STEPS.map((s, i) => (
                <li key={s.title} className="relative pl-6">
                  {/* progress rail */}
                  <span className="absolute left-0 top-1 h-[calc(100%-8px)] w-1 overflow-hidden rounded-full bg-white/10">
                    <motion.span
                      className="block w-full rounded-full bg-brand-500"
                      animate={{ height: i < step ? "100%" : i === step ? "60%" : "0%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </span>
                  <motion.div animate={{ opacity: i === step ? 1 : 0.35 }} className="py-2 sm:py-3">
                    <h3 className="text-xl font-bold sm:text-2xl">{s.title}</h3>
                    <AnimatePresence initial={false}>
                      {i === step && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden text-sm leading-relaxed text-ink-300 sm:text-base"
                        >
                          {s.text}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </li>
              ))}
            </ol>
          </div>

          {/* phone */}
          <motion.div className="order-1 mx-auto lg:order-2" style={{ rotate: phoneRotate }}>
            <div className="relative h-[330px] w-[200px] rounded-[36px] bg-ink-950 p-2.5 shadow-[0_40px_80px_-20px_rgb(0_0_0_/_0.6)] ring-1 ring-white/10 sm:h-[520px] sm:w-[290px]">
              <div className="absolute left-1/2 top-3.5 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-ink-950" />
              <div className="h-full overflow-hidden rounded-[28px] bg-white pt-6 text-ink-900 [zoom:0.72] sm:[zoom:1]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    className="h-full"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.3 }}
                  >
                    {step === 0 && <FindScreen />}
                    {step === 1 && <BookScreen progress={scrollYProgress} />}
                    {step === 2 && <GateScreen progress={scrollYProgress} />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
