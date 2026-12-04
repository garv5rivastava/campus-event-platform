// Landing page. Sections, top to bottom:
// Hero (spotlight + 3D tickets) -> category marquee -> try-booking demo -> scroll story -> closing call to action.
// The real "upcoming events" list is added in Phase 6 when events come from the database.
import Hero from "../../components/home/Hero";
import CategoryMarquee from "../../components/home/CategoryMarquee";
import TryBooking from "../../components/home/TryBooking";
import ScrollStory from "../../components/home/ScrollStory";
import ClosingCta from "../../components/home/ClosingCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryMarquee />
      <TryBooking />
      <ScrollStory />
      <ClosingCta />
    </>
  );
}
