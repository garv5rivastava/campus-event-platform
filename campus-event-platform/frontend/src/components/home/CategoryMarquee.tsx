// Endless scrolling strip of categories, like a marquee board outside a venue.
// It speeds up while you scroll and pauses when you hover it, so links stay clickable.
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useReducedMotion,
} from "motion/react";
import { EVENT_CATEGORIES } from "../../constants/categories";

// keeps a value inside [min, max) by wrapping around, used for the endless loop
function wrap(min: number, max: number, value: number): number {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

export default function CategoryMarquee() {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const baseX = useMotionValue(0);
  const direction = useRef(-1);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const speedBoost = useTransform(smoothVelocity, [-1500, 0, 1500], [4, 0, 4], { clamp: false });

  // the strip is rendered 4 times; moving 25% = one full copy, then it wraps
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  useAnimationFrame((_time, delta) => {
    if (paused || reduceMotion) return;
    const speed = 1.6 * (1 + Math.abs(speedBoost.get()));
    baseX.set(baseX.get() + direction.current * speed * (delta / 1000));
  });

  const items = [...EVENT_CATEGORIES, ...EVENT_CATEGORIES];

  return (
    <section
      className="overflow-hidden border-y border-brand-700 bg-brand-500 py-5 text-white"
      aria-label="Browse by category"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <motion.div className="flex w-max" style={{ x }}>
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy > 0}>
            {items.map((category, i) => (
              <li key={`${copy}-${i}`} className="flex items-center">
                <Link
                  to={`/events?category=${category.slug}`}
                  tabIndex={copy > 0 || i >= EVENT_CATEGORIES.length ? -1 : 0}
                  className="group flex items-center gap-3 px-6 font-display text-3xl font-extrabold whitespace-nowrap sm:text-4xl"
                >
                  <category.icon className="h-7 w-7 transition-transform duration-300 group-hover:rotate-12" aria-hidden />
                  <span className="decoration-4 underline-offset-8 group-hover:underline">{category.label}</span>
                </Link>
                <span className="text-2xl text-brand-200" aria-hidden>
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </section>
  );
}
