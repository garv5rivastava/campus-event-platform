import { useEffect, useState } from "react";

// true on laptops/desktops with a mouse, false on phones.
// We use it to switch off mouse-follow effects on touch screens.
export function useCanHover(): boolean {
  const query = "(hover: hover) and (pointer: fine)";
  const [canHover, setCanHover] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setCanHover(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return canHover;
}
