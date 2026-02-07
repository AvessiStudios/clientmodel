import { HomeDesktop } from "@/components/home-desktop";
import { HomeMobile } from "@/components/home-mobile";

export default function Home() {
  return (
    <>
      {/* Mobile: visible only below md (768px). Edit src/components/home-mobile.tsx for mobile layout/content. */}
      <div className="md:hidden">
        <HomeMobile />
      </div>
      {/* Desktop: visible at md and up. Edit src/components/home-desktop.tsx for desktop layout/content. */}
      <div className="hidden md:block">
        <HomeDesktop />
      </div>
      {/* Footer is rendered by root layout below main */}
    </>
  );
}

