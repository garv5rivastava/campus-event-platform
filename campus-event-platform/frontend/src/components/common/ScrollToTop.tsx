import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router keeps the old scroll position when you change page.
// This puts the user back at the top of each new page.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
