import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyTopBar from "@/components/layout/StickyTopBar";
import SocialProofToast from "@/components/ui/SocialProofToast";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ExitIntentPopup from "@/components/ui/ExitIntentPopup";
import MobileStickyCTA from "@/components/ui/MobileStickyCTA";
import { InventoryProvider } from "@/components/providers/InventoryProvider";
import FramerMotionFallback from "@/components/providers/FramerMotionFallback";
import { getInventory } from "@/lib/supabase/queries";
import { getBookingPhase } from "@/lib/booking";
import { CURRENT_YEAR } from "@/lib/constants";
import { fetchRecentActivities } from "@/lib/recent-activity";

/** Gabarit de l'accueil et des pages marketing, dans la langue du layout racine. */
export default async function MarketingShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [inventory, recentActivities] = await Promise.all([
    getInventory(CURRENT_YEAR),
    fetchRecentActivities(8),
  ]);
  const phase = getBookingPhase(inventory);
  // Supabase injoignable : aucun message de stock plutôt qu'un chiffre inventé.
  const remaining = Math.max(0, inventory?.remaining ?? 1);
  const total = inventory?.total ?? 1;
  return (
    <InventoryProvider phase={phase} remaining={remaining} total={total}>
      <StickyTopBar />
      <Header />
      <main>{children}</main>
      <Footer />
      {/* Incitations à commander : sans objet quand on ne peut pas commander. */}
      {phase === "open" && (
        <>
          <SocialProofToast recentActivities={recentActivities} />
          <ExitIntentPopup />
        </>
      )}
      <WhatsAppButton />
      <MobileStickyCTA />
      <FramerMotionFallback />
    </InventoryProvider>
  );
}
