// Phase 2 check page: proves the frontend can talk to the backend,
// and the backend can talk to MongoDB Atlas.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, XCircle, Loader2, RefreshCw, Server, Database, Ticket } from "lucide-react";
import { fetchHealth } from "../services/healthService";
import { getErrorMessage } from "../services/api";
import type { HealthData } from "../types/api";

type CheckState = "ok" | "fail" | "loading";

function StatusRow(props: { icon: React.ReactNode; label: string; state: CheckState; detail: string }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-ink-100 bg-white px-4 py-3.5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink-50 text-ink-700">
        {props.icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink-900">{props.label}</p>
        <p className="break-words text-sm text-ink-500">{props.detail}</p>
      </div>
      {props.state === "loading" && <Loader2 className="h-5 w-5 animate-spin text-ink-500" />}
      {props.state === "ok" && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
      {props.state === "fail" && <XCircle className="h-5 w-5 text-brand-600" />}
    </div>
  );
}

export default function SystemStatusPage() {
  const [health, setHealth] = useState<HealthData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function runCheck() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchHealth();
      setHealth(data);
    } catch (err) {
      setHealth(null);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    runCheck();
  }, []);

  let serverState: CheckState = "loading";
  let serverDetail = "Checking...";
  let dbState: CheckState = "loading";
  let dbDetail = "Checking...";

  if (!loading) {
    if (error) {
      serverState = "fail";
      serverDetail = error;
      dbState = "fail";
      dbDetail = "Unknown – the API could not be reached";
    } else if (health) {
      serverState = "ok";
      serverDetail = `Running · ${health.environment} · up ${health.uptimeSeconds}s`;
      if (health.database === "connected" && health.dbPingMs !== null) {
        dbState = "ok";
        dbDetail = `Connected to "${health.databaseName}" · ping ${health.dbPingMs} ms`;
      } else {
        dbState = "fail";
        dbDetail = `Database is ${health.database}`;
      }
    }
  }

  const allGood = serverState === "ok" && dbState === "ok";

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white">
            <Ticket className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">CampusPass</h1>
            <p className="text-sm text-ink-500">GLA University event ticketing</p>
          </div>
        </div>

        <section className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-bold">System status</h2>
              <p className="text-sm text-ink-500">Developer check for Phase 2 setup</p>
            </div>
            <button
              type="button"
              onClick={runCheck}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-ink-100 px-3 py-1.5 text-sm font-semibold text-ink-700 transition hover:bg-ink-50 disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              Recheck
            </button>
          </div>

          <div className="space-y-3">
            <StatusRow icon={<Server className="h-5 w-5" />} label="Backend API" state={serverState} detail={serverDetail} />
            <StatusRow icon={<Database className="h-5 w-5" />} label="MongoDB Atlas" state={dbState} detail={dbDetail} />
          </div>

          {!loading && (
            <p
              className={`mt-5 rounded-lg px-3 py-2 text-sm font-medium ${
                allGood ? "bg-emerald-50 text-emerald-700" : "bg-brand-50 text-brand-700"
              }`}
            >
              {allGood
                ? "Frontend, backend and database are connected."
                : "Something is not connected yet. Check the backend terminal for errors."}
            </p>
          )}
        </section>

        <p className="mt-4 text-center text-xs text-ink-500">
          API: {import.meta.env.VITE_API_URL || "http://localhost:5000/api"}
        </p>

        {/* Only visible while developing (npm run dev), hidden in the deployed site */}
        {import.meta.env.DEV && (
          <nav className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm font-semibold" aria-label="Layout previews">
            <Link to="/" className="text-ink-700 hover:text-brand-600">Home</Link>
            <Link to="/organizer" className="text-ink-700 hover:text-brand-600">Organizer</Link>
            <Link to="/admin" className="text-ink-700 hover:text-brand-600">Admin</Link>
            <Link to="/volunteer" className="text-ink-700 hover:text-brand-600">Volunteer</Link>
          </nav>
        )}
      </div>
    </main>
  );
}
