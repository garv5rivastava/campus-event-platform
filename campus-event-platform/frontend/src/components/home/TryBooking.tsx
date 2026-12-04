// Interactive demo on the home page: visitors can try both booking types.
// Nothing here is saved – it is a sandbox that shows how the real booking (Phase 7) will feel.
import { useState } from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import { Armchair, Minus, Plus, Tent, X } from "lucide-react";
import AnimatedNumber from "../common/AnimatedNumber";
import Button from "../ui/Button";
import { cn } from "../../utils/cn";

const MAX_TICKETS = 4; // same rule the real system will enforce per student

/* ---------------- Indoor: seat map ---------------- */

const ROWS = ["A", "B", "C", "D", "E", "F", "G", "H"];
const SEATS_PER_ROW = 12;
const AISLE_AFTER = 6;
const ALREADY_BOOKED = new Set([
  "A-3", "A-4", "A-9", "B-6", "B-7", "B-11", "C-1", "C-2", "D-5", "D-8", "D-9",
  "E-12", "F-3", "F-4", "F-5", "G-10", "H-1", "H-6", "H-7",
]);

function seatPrice(row: string): number {
  return ["A", "B", "C"].includes(row) ? 199 : 99;
}

function SeatMapDemo({ onLimit }: { onLimit: () => void }) {
  const [selected, setSelected] = useState<string[]>([]);

  function toggleSeat(seat: string) {
    if (selected.includes(seat)) {
      setSelected(selected.filter((s) => s !== seat));
    } else if (selected.length >= MAX_TICKETS) {
      onLimit();
    } else {
      setSelected([...selected, seat]);
    }
  }

  const total = selected.reduce((sum, seat) => sum + seatPrice(seat.split("-")[0]), 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
      <div className="overflow-x-auto pb-2">
        <div className="mx-auto w-max">
          <div className="mx-auto mb-2 h-2 w-4/5 rounded-full bg-gradient-to-r from-transparent via-ink-400 to-transparent" />
          <p className="mb-6 text-center text-xs font-semibold text-ink-400">Stage this way</p>

          <div className="space-y-2" role="grid" aria-label="Seat map demo">
            {ROWS.map((row) => (
              <div key={row} className="flex items-center gap-1.5" role="row">
                <span className="w-5 text-xs font-bold text-ink-400">{row}</span>
                {Array.from({ length: SEATS_PER_ROW }, (_, i) => {
                  const seat = `${row}-${i + 1}`;
                  const booked = ALREADY_BOOKED.has(seat);
                  const isSelected = selected.includes(seat);
                  return (
                    <motion.button
                      key={seat}
                      type="button"
                      role="gridcell"
                      disabled={booked}
                      onClick={() => toggleSeat(seat)}
                      whileHover={booked ? undefined : { y: -3 }}
                      whileTap={booked ? undefined : { scale: 0.85 }}
                      animate={isSelected ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                      transition={{ duration: 0.25 }}
                      aria-pressed={isSelected}
                      aria-label={`Seat ${seat}, ₹${seatPrice(row)}, ${booked ? "booked" : isSelected ? "selected" : "available"}`}
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-t-lg rounded-b-sm text-[10px] font-bold transition-colors sm:h-8 sm:w-8",
                        i === AISLE_AFTER && "ml-4",
                        booked && "cursor-not-allowed bg-ink-200 text-transparent",
                        isSelected && "bg-brand-500 text-white shadow-[0_6px_14px_-4px_rgb(215_38_61_/_0.6)]",
                        !booked && !isSelected && seatPrice(row) === 199 && "border-2 border-gold-400 bg-white text-gold-700 hover:bg-gold-100",
                        !booked && !isSelected && seatPrice(row) === 99 && "border-2 border-ink-300 bg-white text-ink-500 hover:border-ink-900"
                      )}
                    >
                      {i + 1}
                    </motion.button>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold text-ink-500">
            <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-sm border-2 border-gold-400" /> Front ₹199</span>
            <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-sm border-2 border-ink-300" /> Regular ₹99</span>
            <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-sm bg-ink-200" /> Booked</span>
            <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-sm bg-brand-500" /> Your pick</span>
          </div>
        </div>
      </div>

      <Summary
        empty="Tap a seat to pick it."
        total={total}
        count={selected.length}
        onClear={() => setSelected([])}
      >
        <AnimatePresence initial={false}>
          {selected.map((seat) => (
            <motion.li
              key={seat}
              layout
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="inline-flex items-center gap-1 rounded-full bg-brand-50 py-1 pl-3 pr-1 text-sm font-bold text-brand-700"
            >
              {seat}
              <button
                type="button"
                onClick={() => toggleSeat(seat)}
                className="rounded-full p-1 hover:bg-brand-100"
                aria-label={`Remove seat ${seat}`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </Summary>
    </div>
  );
}

/* ---------------- Open ground: zones ---------------- */

const ZONES = [
  { name: "VIP", price: 499, capacity: 50, left: 12, bar: "bg-gold-400", chip: "bg-gold-100 text-gold-700" },
  { name: "Front", price: 249, capacity: 150, left: 64, bar: "bg-brand-500", chip: "bg-brand-50 text-brand-700" },
  { name: "General", price: 149, capacity: 300, left: 211, bar: "bg-ink-700", chip: "bg-ink-100 text-ink-700" },
];

function ZoneDemo({ onLimit }: { onLimit: () => void }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({ VIP: 0, Front: 0, General: 0 });
  const totalCount = Object.values(quantities).reduce((a, b) => a + b, 0);
  const total = ZONES.reduce((sum, z) => sum + z.price * quantities[z.name], 0);

  function change(name: string, delta: number) {
    const zone = ZONES.find((z) => z.name === name)!;
    const next = quantities[name] + delta;
    if (next < 0) return;
    if (delta > 0 && totalCount >= MAX_TICKETS) {
      onLimit();
      return;
    }
    if (next > zone.left) return;
    setQuantities({ ...quantities, [name]: next });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
      <div>
        <div className="mx-auto mb-2 h-2 w-3/5 rounded-full bg-gradient-to-r from-transparent via-ink-400 to-transparent" />
        <p className="mb-6 text-center text-xs font-semibold text-ink-400">Stage this way</p>

        <ul className="space-y-3">
          {ZONES.map((zone) => {
            const qty = quantities[zone.name];
            const remaining = zone.left - qty;
            const fill = ((zone.capacity - remaining) / zone.capacity) * 100;
            return (
              <li key={zone.name} className="rounded-2xl border border-ink-200 bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", zone.chip)}>{zone.name}</span>
                    <span className="text-sm font-bold text-ink-900">₹{zone.price}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.85 }}
                      onClick={() => change(zone.name, -1)}
                      disabled={qty === 0}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-700 hover:bg-ink-50 disabled:opacity-40"
                      aria-label={`Remove one ${zone.name} pass`}
                    >
                      <Minus className="h-4 w-4" />
                    </motion.button>
                    <span className="w-8 text-center font-display text-lg font-bold tabular-nums" aria-live="polite">
                      {qty}
                    </span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.85 }}
                      onClick={() => change(zone.name, 1)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-900 text-white hover:bg-ink-800"
                      aria-label={`Add one ${zone.name} pass`}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.button>
                  </div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink-100">
                  <motion.div
                    className={cn("h-full rounded-full", zone.bar)}
                    initial={false}
                    animate={{ width: `${fill}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  />
                </div>
                <p className="mt-1.5 text-xs font-semibold text-ink-500">
                  {remaining} of {zone.capacity} left
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      <Summary
        empty="Add passes with the + buttons."
        total={total}
        count={totalCount}
        onClear={() => setQuantities({ VIP: 0, Front: 0, General: 0 })}
      >
        <AnimatePresence initial={false}>
          {ZONES.filter((z) => quantities[z.name] > 0).map((zone) => (
            <motion.li
              key={zone.name}
              layout
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className={cn("rounded-full px-3 py-1 text-sm font-bold", zone.chip)}
            >
              {quantities[zone.name]} × {zone.name}
            </motion.li>
          ))}
        </AnimatePresence>
      </Summary>
    </div>
  );
}

/* ---------------- Shared summary panel ---------------- */

interface SummaryProps {
  empty: string;
  total: number;
  count: number;
  onClear: () => void;
  children: React.ReactNode;
}

function Summary({ empty, total, count, onClear, children }: SummaryProps) {
  return (
    <aside className="flex flex-col rounded-2xl bg-ink-900 p-5 text-white lg:sticky lg:top-24 lg:self-start">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink-300">Your selection</p>
        <p className="text-xs font-semibold text-ink-400">
          {count}/{MAX_TICKETS}
        </p>
      </div>
      <ul className="mt-3 flex min-h-[44px] flex-wrap gap-2">
        {count === 0 && <li className="text-sm text-ink-400">{empty}</li>}
        {children}
      </ul>
      <div className="mt-5 border-t border-white/10 pt-4">
        <p className="text-sm text-ink-300">Total</p>
        <AnimatedNumber value={total} prefix="₹" className="font-display text-4xl font-extrabold tabular-nums" />
      </div>
      <div className="mt-5 grid gap-2">
        <Button to="/events" fullWidth>
          Find a real event
        </Button>
        {count > 0 && (
          <button type="button" onClick={onClear} className="text-sm font-semibold text-ink-400 hover:text-white">
            Clear selection
          </button>
        )}
      </div>
    </aside>
  );
}

/* ---------------- Section ---------------- */

const TABS = [
  { id: "indoor", label: "Auditorium seats", icon: Armchair },
  { id: "ground", label: "Open-ground zones", icon: Tent },
] as const;

export default function TryBooking() {
  const [tab, setTab] = useState<"indoor" | "ground">("indoor");
  const [limitHit, setLimitHit] = useState(0); // time of the last "too many tickets" attempt
  const [panelRef, animatePanel] = useAnimate();

  // Shake the panel without re-mounting it, so the user's selection is kept
  function handleLimit() {
    setLimitHit(Date.now());
    animatePanel(panelRef.current, { x: [0, -10, 10, -6, 6, 0] }, { duration: 0.4 });
  }

  return (
    <section id="try" className="bg-ink-50 py-20 sm:py-28" aria-labelledby="try-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h2 id="try-title" className="text-4xl font-extrabold text-ink-900 sm:text-6xl">
            Go on, pick a seat.
          </h2>
          <p className="mt-4 text-lg text-ink-500">
            Auditoriums get a seat map. Grounds get zones with a safe capacity. Try both below. This is a demo, so
            nothing gets booked.
          </p>
        </motion.div>

        <div className="mt-10 inline-flex rounded-2xl bg-white p-1.5 ring-1 ring-ink-200" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors sm:px-5",
                tab === t.id ? "text-white" : "text-ink-700 hover:text-ink-900"
              )}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="try-tab"
                  className="absolute inset-0 rounded-xl bg-ink-900"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <t.icon className="relative h-4 w-4" aria-hidden />
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>

        <div ref={panelRef} className="mt-6 rounded-[28px] bg-white p-5 shadow-lift ring-1 ring-ink-100 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              {tab === "indoor" ? <SeatMapDemo onLimit={handleLimit} /> : <ZoneDemo onLimit={handleLimit} />}
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {limitHit > 0 && (
            <motion.p
              key={limitHit}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 text-sm font-semibold text-brand-600"
              role="status"
            >
              Up to {MAX_TICKETS} tickets per student per event.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
