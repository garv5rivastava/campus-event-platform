// Hero visual: three sample tickets (one per kind of event) stacked like a hand of cards.
// - Mouse over it: the stack tilts in 3D toward the cursor and the tickets fan out.
// - Scroll down: the tickets drift apart at different speeds (parallax).
// These are illustrations, not real bookings.
import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, useReducedMotion } from "motion/react";
import FakeQr from "./FakeQr";
import { useCanHover } from "../../hooks/useCanHover";
import { cn } from "../../utils/cn";

interface SampleTicket {
  kind: string;
  title: string;
  venue: string;
  when: string;
  slotLabel: string;
  slotValue: string;
  headClass: string;
  qrSeed: number;
}

const TICKETS: SampleTicket[] = [
  {
    kind: "Dandiya night",
    title: "Garba under the lights",
    venue: "Central ground",
    when: "Sat, 7:30 PM",
    slotLabel: "Zone",
    slotValue: "General",
    headClass: "bg-ink-800 text-white",
    qrSeed: 31,
  },
  {
    kind: "DJ night",
    title: "Fest closing night",
    venue: "Main ground",
    when: "Sun, 8:00 PM",
    slotLabel: "Zone",
    slotValue: "VIP",
    headClass: "bg-gold-400 text-ink-900",
    qrSeed: 19,
  },
  {
    kind: "Guest lecture",
    title: "Building for the next billion users",
    venue: "Main Auditorium",
    when: "Fri, 6:30 PM",
    slotLabel: "Seat",
    slotValue: "C-14",
    headClass: "bg-brand-500 text-white",
    qrSeed: 7,
  },
];

// resting position of each ticket, and how far it fans out on hover
const REST = [
  { x: -46, y: 26, rotate: -11 },
  { x: 40, y: 10, rotate: 8 },
  { x: 0, y: 0, rotate: -2 },
];
const FANNED = [
  { x: -120, y: 40, rotate: -16 },
  { x: 112, y: 20, rotate: 13 },
  { x: 0, y: -14, rotate: -1 },
];

function Ticket({ ticket }: { ticket: SampleTicket }) {
  return (
    <div className="w-[270px] overflow-hidden rounded-[20px] bg-white shadow-[0_30px_60px_-25px_rgb(16_18_26_/_0.55)] ring-1 ring-ink-200 sm:w-[300px]">
      <div className={cn("px-5 pb-4 pt-5", ticket.headClass)}>
        <p className="text-xs font-bold opacity-80">{ticket.kind}</p>
        <p className="mt-1 font-display text-xl font-bold leading-tight">{ticket.title}</p>
      </div>
      <dl className="grid grid-cols-2 gap-3 px-5 py-4 text-xs">
        <div>
          <dt className="text-ink-500">Venue</dt>
          <dd className="font-semibold text-ink-900">{ticket.venue}</dd>
        </div>
        <div>
          <dt className="text-ink-500">When</dt>
          <dd className="font-semibold text-ink-900">{ticket.when}</dd>
        </div>
      </dl>
      <div className="relative h-5" aria-hidden>
        <div className="absolute -left-2.5 top-0 h-5 w-5 rounded-full bg-ink-950" />
        <div className="absolute -right-2.5 top-0 h-5 w-5 rounded-full bg-ink-950" />
        <div className="absolute inset-x-4 top-1/2 border-t-2 border-dashed border-ink-200" />
      </div>
      <div className="flex items-center gap-4 px-5 pb-5 pt-2">
        <div className="h-16 w-16 shrink-0 rounded-md p-0.5 ring-1 ring-ink-200">
          <FakeQr seed={ticket.qrSeed} />
        </div>
        <div>
          <p className="text-xs text-ink-500">{ticket.slotLabel}</p>
          <p className="font-display text-2xl font-extrabold text-ink-900">{ticket.slotValue}</p>
        </div>
      </div>
    </div>
  );
}

export default function TicketStack() {
  const ref = useRef<HTMLDivElement>(null);
  const canHover = useCanHover();
  const reduceMotion = useReducedMotion();
  const [fanned, setFanned] = useState(false);

  // 3D tilt following the mouse
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), { stiffness: 150, damping: 18 });

  // parallax while scrolling past the hero
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const backY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const frontY = useTransform(scrollYProgress, [0, 1], [0, 20]);
  const layerY = [backY, midY, frontY];

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (!canHover || reduceMotion) return;
    const box = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - box.left) / box.width - 0.5);
    mouseY.set((e.clientY - box.top) / box.height - 0.5);
  }

  function handleLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setFanned(false);
  }

  return (
    <div
      ref={ref}
      className="relative flex h-[440px] items-center justify-center sm:h-[500px]"
      style={{ perspective: 1200 }}
      onMouseMove={handleMove}
      onMouseEnter={() => canHover && setFanned(true)}
      onMouseLeave={handleLeave}
      aria-hidden
    >
      <motion.div className="relative" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {TICKETS.map((ticket, index) => {
          const pose = fanned ? FANNED[index] : REST[index];
          return (
            <motion.div
              key={ticket.title}
              className={cn(index < 2 && "absolute inset-0")}
              style={{ y: layerY[index] }}
            >
              <motion.div
                initial={{ opacity: 0, y: 80, rotate: pose.rotate - 10, scale: 0.9 }}
                animate={{ opacity: 1, x: pose.x, y: pose.y, rotate: pose.rotate, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 16,
                  delay: fanned ? 0 : 0.25 + index * 0.12,
                }}
              >
                <Ticket ticket={ticket} />
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
