import { Link } from "react-router-dom";
import Logo from "../brand/Logo";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">
            Seats and passes for events at GLA University, Mathura. Book online, show your QR at the gate.
          </p>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold tracking-normal text-white">Browse</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/events" className="hover:text-white">
                All events
              </Link>
            </li>
            <li>
              <Link to="/my-tickets" className="hover:text-white">
                My tickets
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold tracking-normal text-white">Account</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/login" className="hover:text-white">
                Sign in
              </Link>
            </li>
            <li>
              <Link to="/register" className="hover:text-white">
                Create student account
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-800">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-ink-500 sm:px-6">
          © {year} CampusPass. B.Tech CSE major project, Group 289, GLA University.
        </p>
      </div>
    </footer>
  );
}
