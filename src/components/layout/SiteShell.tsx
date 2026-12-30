"use client";

import { usePathname } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingCTA from "@/components/layout/FloatingCTA";
import EngagementFloatingCTA from "@/components/layout/EngagementFloatingCTA";
import ContactFormPopup from "@/components/forms/ContactFormPopup";
import ChannelPartnerFormPopup from "@/components/forms/ChannelPartnerFormPopup";
import ClickTracker from "@/components/analytics/ClickTracker";
import ClarityTracker from "@/components/analytics/ClarityTracker";

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "";
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <><ClarityTracker pathname={pathname} />{children}</>;
  }

  return (
    <>
      <ClarityTracker pathname={pathname} />
      <ClickTracker />
      <Navbar />

      <div className={pathname === "/" || pathname === "/projects/supraja-iris-resort-plots" ? "min-h-screen" : "min-h-screen pt-[76px]"}>{children}</div>

      <Footer />

      <EngagementFloatingCTA />
      <FloatingCTA />
      <ContactFormPopup key={pathname} />
      <ChannelPartnerFormPopup />
    </>
  );
}
