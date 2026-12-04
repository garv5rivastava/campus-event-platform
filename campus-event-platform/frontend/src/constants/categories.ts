// Event categories. The backend Event model (Phase 5) will use the same slugs.
import { Mic, Music, Palette, Wrench, PartyPopper, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface EventCategory {
  slug: string;
  label: string;
  hint: string;
  icon: LucideIcon;
}

export const EVENT_CATEGORIES: EventCategory[] = [
  { slug: "talks", label: "Talks", hint: "TEDx, guest lectures", icon: Mic },
  { slug: "music", label: "Music nights", hint: "Concerts, DJ nights", icon: Music },
  { slug: "cultural", label: "Cultural", hint: "Dandiya, dance, drama", icon: Palette },
  { slug: "workshops", label: "Workshops", hint: "Hands-on sessions", icon: Wrench },
  { slug: "fests", label: "Fests", hint: "Multi-day festivals", icon: PartyPopper },
  { slug: "sports", label: "Sports", hint: "Matches, tournaments", icon: Trophy },
];
