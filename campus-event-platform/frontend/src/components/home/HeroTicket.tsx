// Decorative sample ticket for the home page hero.
// It is an illustration of what students receive – not real booking data.

// Builds a fixed QR-looking pattern (same every render, so it does not flicker).
function buildPattern(size: number): boolean[] {
  const cells: boolean[] = [];
  let seed = 7;
  for (let i = 0; i < size * size; i++) {
    seed = (seed * 9301 + 49297) % 233280;
    cells.push(seed / 233280 > 0.52);
  }
  return cells;
}

const GRID = 13;
const pattern = buildPattern(GRID);

function isFinderCorner(row: number, col: number): boolean {
  const inBox = (r: number, c: number) => r >= 0 && r < 4 && c >= 0 && c < 4;
  return inBox(row, col) || inBox(row, col - (GRID - 4)) || inBox(row - (GRID - 4), col);
}

function FakeQr() {
  return (
    <svg viewBox={`0 0 ${GRID} ${GRID}`} className="h-full w-full" aria-hidden shapeRendering="crispEdges">
      {pattern.map((on, i) => {
        const row = Math.floor(i / GRID);
        const col = i % GRID;
        if (isFinderCorner(row, col)) return null;
        return on ? <rect key={i} x={col} y={row} width="1" height="1" fill="#1A1D29" /> : null;
      })}
      {[
        [0, 0],
        [GRID - 4, 0],
        [0, GRID - 4],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="4" height="4" fill="#1A1D29" />
          <rect x={x + 0.8} y={y + 0.8} width="2.4" height="2.4" fill="#fff" />
          <rect x={x + 1.4} y={y + 1.4} width="1.2" height="1.2" fill="#1A1D29" />
        </g>
      ))}
    </svg>
  );
}

export default function HeroTicket() {
  return (
    <figure className="relative mx-auto w-full max-w-[360px]">
      <div className="animate-ticket-in relative overflow-hidden rounded-[22px] bg-white shadow-[0_30px_60px_-25px_rgb(26_29_41_/_0.45)] ring-1 ring-ink-200">
        {/* Top part of the ticket */}
        <div className="bg-brand-500 px-6 pb-5 pt-6 text-white">
          <p className="text-sm font-semibold text-brand-100">Guest lecture</p>
          <p className="mt-1 font-display text-2xl font-bold leading-tight">Building for the next billion users</p>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-4 px-6 py-5 text-sm">
          <div>
            <dt className="text-ink-500">Venue</dt>
            <dd className="font-semibold text-ink-900">Main Auditorium</dd>
          </div>
          <div>
            <dt className="text-ink-500">When</dt>
            <dd className="font-semibold text-ink-900">Fri, 6:30 PM</dd>
          </div>
          <div>
            <dt className="text-ink-500">Row</dt>
            <dd className="font-display text-2xl font-bold text-ink-900">C</dd>
          </div>
          <div>
            <dt className="text-ink-500">Seat</dt>
            <dd className="font-display text-2xl font-bold text-ink-900">14</dd>
          </div>
        </dl>

        {/* Perforation with notches on both sides */}
        <div className="relative h-6" aria-hidden>
          <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-ink-50 ring-1 ring-ink-200" />
          <div className="absolute -right-3 top-0 h-6 w-6 rounded-full bg-ink-50 ring-1 ring-ink-200" />
          <div className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-ink-200" />
        </div>

        {/* Stub with QR */}
        <div className="flex items-center gap-4 px-6 pb-6 pt-3">
          <div className="h-20 w-20 shrink-0 rounded-lg bg-white p-1 ring-1 ring-ink-200">
            <FakeQr />
          </div>
          <div className="text-sm">
            <p className="font-semibold text-ink-900">Show this at Gate 2</p>
            <p className="mt-0.5 text-ink-500">Scanned once, then marked used.</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-xs text-ink-500">Sample ticket</figcaption>
    </figure>
  );
}
