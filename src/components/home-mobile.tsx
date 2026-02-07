import { Hero } from "@/components/hero";
import { LatestWork } from "@/components/latest-work";
import { CompCard } from "@/components/comp-card";
import { BookingForm } from "@/components/booking-form";

/**
 * Mobile-only home page content.
 * Shown only below md breakpoint (hidden on desktop).
 * Edit layout, order, and sections here for mobile without affecting desktop.
 */
export function HomeMobile() {
  return (
    <>
      <Hero />
      <LatestWork />
      <CompCard />
      <BookingForm />
    </>
  );
}
