// Last section before the footer: a huge headline that scales up as it scrolls into view.
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Button from "../ui/Button";

export default function ClosingCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <section ref={ref} className="overflow-hidden bg-white py-24 sm:py-32" aria-labelledby="cta-title">
      <motion.div style={{ scale, opacity }} className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <h2 id="cta-title" className="text-5xl font-extrabold leading-[0.95] text-ink-900 sm:text-7xl lg:text-8xl">
          The next event is
          <br />
          one tap away.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-lg text-ink-500">
          Sign up with your @gla.ac.in email and keep every ticket in one place.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button to="/register" size="lg">
            Create student account
          </Button>
          <Button to="/events" size="lg" variant="secondary">
            Browse events
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
