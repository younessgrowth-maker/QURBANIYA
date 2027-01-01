import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import OrderMessagesPanel from "@/components/admin/OrderMessagesPanel";
import { requireAdmin } from "@/lib/admin-guard";
import { AID_YEAR } from "@/lib/constants";
import { getOrderMessagesStatus } from "@/lib/order-messages";
import { createServiceRoleClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  await requireAdmin("/admin/messages");
  const messages = await getOrderMessagesStatus(createServiceRoleClient()).catch(() => null);
  return (
    <div className="min-h-screen bg-bg-primary py-8 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/admin" className="text-text-muted hover:text-gold inline-flex items-center gap-1 text-sm mb-2">
          <ArrowLeft size={14} /> Retour admin
        </Link>
        <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2">
          Messages aux clients <span className="text-gold">Aïd {AID_YEAR}</span>
        </h1>
        <p className="text-text-muted mb-8">
          Des emails de suivi, sans offre. Chaque commande payée reçoit chaque message une seule
          fois. Le rappel J-7 part tout seul.
        </p>
        <OrderMessagesPanel initialMessages={messages} />
      </div>
    </div>
  );
}
