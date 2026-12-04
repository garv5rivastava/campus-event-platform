// Explains the two booking types from the synopsis with small diagrams:
// indoor = pick exact seats, open ground = pick a zone + quantity.
import { Armchair, Tent } from "lucide-react";
import { cn } from "../../utils/cn";

const ROWS = ["A", "B", "C", "D", "E"];
const SEATS_PER_SIDE = 5;
// seats already taken in the diagram, written as "row-seatNumber"
const BOOKED = new Set(["A-3", "A-4", "A-7", "B-2", "B-8", "C-5", "D-1", "D-9", "D-10", "E-6"]);
const SELECTED = new Set(["C-6", "C-7"]);

function SeatDiagram() {
  return (
    <div aria-hidden>
      <div className="mx-auto mb-5 h-1.5 w-3/4 rounded-full bg-ink-300" />
      <p className="-mt-3 mb-4 text-center text-[11px] font-semibold text-ink-400">Stage</p>
      <div className="space-y-1.5">
        {ROWS.map((row) => (
          <div key={row} className="flex items-center justify-center gap-1.5">
            <span className="w-3 text-[10px] font-bold text-ink-400">{row}</span>
            {Array.from({ length: SEATS_PER_SIDE * 2 }, (_, i) => {
              const seatNo = i + 1;
              const key = `${row}-${seatNo}`;
              const booked = BOOKED.has(key);
              const selected = SELECTED.has(key);
              return (
                <span
                  key={key}
                  className={cn(
                    "h-4 w-4 rounded-[4px] sm:h-5 sm:w-5",
                    i === SEATS_PER_SIDE && "ml-3",
                    booked && "bg-ink-200",
                    selected && "bg-brand-500",
                    !booked && !selected && "border border-ink-300 bg-white"
                  )}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-center gap-4 text-xs text-ink-500">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-[3px] border border-ink-300 bg-white" /> Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-[3px] bg-ink-200" /> Booked
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-[3px] bg-brand-500" /> Your pick
        </span>
      </div>
    </div>
  );
}

const ZONES = [
  { name: "VIP", capacity: 50, left: 12, className: "bg-gold-100 text-gold-700 ring-gold-400/40" },
  { name: "Front", capacity: 150, left: 64, className: "bg-brand-50 text-brand-700 ring-brand-200" },
  { name: "General", capacity: 300, left: 211, className: "bg-ink-100 text-ink-700 ring-ink-200" },
];

function ZoneDiagram() {
  return (
    <div aria-hidden>
      <div className="mx-auto mb-5 h-1.5 w-1/2 rounded-full bg-ink-300" />
      <p className="-mt-3 mb-4 text-center text-[11px] font-semibold text-ink-400">Stage</p>
      <div className="flex flex-col items-center gap-1.5">
        {ZONES.map((zone, index) => (
          <div
            key={zone.name}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 ring-1",
              zone.className,
              index === 0 && "h-9 w-[45%] min-w-[150px]",
              index === 1 && "h-11 w-[72%]",
              index === 2 && "h-14 w-full"
            )}
          >
            <span className="text-xs font-bold">{zone.name}</span>
            <span className="text-xs font-semibold">
              {zone.left} of {zone.capacity} left
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BookingModes() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="booking-modes-title">
      <div className="max-w-2xl">
        <h2 id="booking-modes-title" className="text-3xl font-bold text-ink-900 sm:text-4xl">
          Booking works the way the venue does
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink-500">
          An auditorium has numbered seats. A ground has open areas. CampusPass handles each one differently.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <article className="rounded-[var(--radius-panel)] border border-ink-100 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Armchair className="h-5 w-5 text-brand-500" aria-hidden />
            <h3 className="text-xl font-bold">Indoor events</h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">
            Talks, guest lectures and meetups in auditoriums. Pick your exact seats from the seat map. Each seat can be
            booked by only one person.
          </p>
          <div className="mt-7 rounded-xl bg-ink-50 px-3 py-6">
            <SeatDiagram />
          </div>
        </article>

        <article className="rounded-[var(--radius-panel)] border border-ink-100 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Tent className="h-5 w-5 text-brand-500" aria-hidden />
            <h3 className="text-xl font-bold">Open-ground events</h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">
            DJ nights, dandiya and fests. Choose a zone and how many passes you need. Each zone stops selling when it
            reaches its safe capacity.
          </p>
          <div className="mt-7 rounded-xl bg-ink-50 px-4 py-6">
            <ZoneDiagram />
          </div>
        </article>
      </div>
    </section>
  );
}
