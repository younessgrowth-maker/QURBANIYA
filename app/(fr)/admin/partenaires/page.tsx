import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PartnerKit from "@/components/admin/PartnerKit";
import { requireAdmin } from "@/lib/admin-guard";
import { AID_YEAR } from "@/lib/constants";
import { PARTNER_KINDS } from "@/lib/partners/link";
import { getPartnerResults } from "@/lib/partners/results";
import { createServiceRoleClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminPartnersPage() {
  await requireAdmin("/admin/partenaires");
  const results = await getPartnerResults(createServiceRoleClient()).catch(() => null);
  return (
    <div className="min-h-screen bg-bg-primary py-8 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/admin" className="text-text-muted hover:text-gold inline-flex items-center gap-1 text-sm mb-2">
          <ArrowLeft size={14} /> Retour admin
        </Link>
        <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2">
          Partenaires <span className="text-gold">Aïd {AID_YEAR}</span>
        </h1>
        <p className="text-text-muted mb-8">
          Une affiche et un lien par partenaire, pour savoir d&apos;où viennent les commandes. Demandez toujours
          l&apos;accord avant d&apos;afficher.
        </p>
        <PartnerKit />
        <section className="mt-6 rounded-xl border border-gray-100 bg-white p-5 md:p-6 shadow-sm">
          <h2 className="font-playfair text-xl font-bold mb-3">Résultats</h2>
          {results === null ? (
            <p className="text-sm text-error">Les résultats n&apos;ont pas pu être lus. Rechargez la page.</p>
          ) : results.length === 0 ? (
            <p className="text-sm text-text-muted">
              Aucune commande ni inscription par un partenaire pour l&apos;instant.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-start">
                    <th className="py-2 pe-4 text-start">Partenaire</th>
                    <th className="py-2 pe-4 text-end">Inscrits</th>
                    <th className="py-2 pe-4 text-end">Commandes</th>
                    <th className="py-2 text-end">Moutons</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r) => (
                    <tr key={`${r.kind} ${r.slug}`} className="border-b border-gray-100">
                      <td className="py-2 pe-4">
                        {r.slug} <span className="text-text-muted">({PARTNER_KINDS[r.kind].toLowerCase()})</span>
                      </td>
                      <td className="py-2 pe-4 text-end">{r.signups}</td>
                      <td className="py-2 pe-4 text-end">{r.orders}</td>
                      <td className="py-2 text-end">{r.sheep}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="mt-3 text-xs text-text-muted">
            Ne compte que les personnes qui commandent juste après avoir scanné le code ou ouvert le lien. Celles qui
            reviennent plus tard par elles-mêmes n&apos;y figurent pas.
          </p>
        </section>
      </div>
    </div>
  );
}
