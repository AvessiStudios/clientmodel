import { Hero } from "@/components/hero";
import { LatestWork } from "@/components/latest-work";
import { CompCard } from "@/components/comp-card";
import { BookingForm } from "@/components/booking-form";

/**
 * Desktop home page content.
 * Shown only at md breakpoint and up (hidden on mobile).
 */
export function HomeDesktop() {
  return (
    <>
      <Hero />
      <LatestWork />
      <CompCard />
      <BookingForm />
    </>
  );
}
