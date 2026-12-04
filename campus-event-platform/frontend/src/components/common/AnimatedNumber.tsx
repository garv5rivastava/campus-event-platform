// Counts smoothly from the old number to the new one, e.g. a price total ₹198 -> ₹396.
import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "motion/react";

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  className?: string;
}

export default function AnimatedNumber({ value, prefix = "", className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const previous = useRef(value);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reduceMotion) {
      node.textContent = prefix + value.toLocaleString("en-IN");
      previous.current = value;
      return;
    }

    const controls = animate(previous.current, value, {
      duration: 0.5,
      ease: "easeOut",
      onUpdate: (latest) => {
        node.textContent = prefix + Math.round(latest).toLocaleString("en-IN");
      },
    });
    previous.current = value;
    return () => controls.stop();
  }, [value, prefix, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix + value.toLocaleString("en-IN")}
    </span>
  );
}
