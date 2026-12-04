// Event listing. The search box and category filters already work through the URL
// (?q=...&category=...), so links from the home page land here correctly.
// Phase 6 replaces the notice below with real events from GET /api/events.
import { useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import PhaseNotice from "../../components/common/PhaseNotice";
import { EVENT_CATEGORIES } from "../../constants/categories";
import { cn } from "../../utils/cn";

export default function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "";
  const activeQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(activeQuery);

  function updateParams(changes: Record<string, string>) {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    setSearchParams(next);
  }

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    updateParams({ q: query.trim() });
  }

  const categoryLabel = EVENT_CATEGORIES.find((c) => c.slug === activeCategory)?.label;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold text-ink-900 sm:text-4xl">Events</h1>
      <p className="mt-2 text-ink-500">Approved events at GLA University.</p>

      <form onSubmit={handleSearch} className="mt-6 flex max-w-xl gap-2" role="search">
        <Input
          aria-label="Search events"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search events, clubs or venues"
          icon={<Search className="h-4 w-4" />}
        />
        <Button type="submit" variant="dark">
          Search
        </Button>
      </form>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <button
          type="button"
          onClick={() => updateParams({ category: "" })}
          aria-pressed={!activeCategory}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
            !activeCategory ? "border-ink-900 bg-ink-900 text-white" : "border-ink-200 bg-white text-ink-700 hover:border-ink-900"
          )}
        >
          All
        </button>
        {EVENT_CATEGORIES.map((category) => {
          const active = category.slug === activeCategory;
          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => updateParams({ category: active ? "" : category.slug })}
              aria-pressed={active}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                active ? "border-ink-900 bg-ink-900 text-white" : "border-ink-200 bg-white text-ink-700 hover:border-ink-900"
              )}
            >
              <category.icon className="h-4 w-4" aria-hidden />
              {category.label}
            </button>
          );
        })}
      </div>

      {(activeQuery || categoryLabel) && (
        <p className="mt-6 text-sm text-ink-500">
          Showing filters:
          {activeQuery && <span className="ml-1 font-semibold text-ink-900">“{activeQuery}”</span>}
          {activeQuery && categoryLabel && <span>,</span>}
          {categoryLabel && <span className="ml-1 font-semibold text-ink-900">{categoryLabel}</span>}
        </p>
      )}

      <div className="mt-8">
        <PhaseNotice
          title="Event listing"
          phase={6}
          description="Approved events will load here from the database, filtered by your search and category, with date filters and ticket availability."
        />
      </div>
    </div>
  );
}
