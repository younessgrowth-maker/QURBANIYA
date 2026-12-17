import type { Metadata } from "next";
import NotFound, { metadata as notFoundMetadata } from "@/app/(fr)/not-found";
import RootShell, { rootMetadata } from "@/components/layout/RootShell";

// 404 pour les URL qui ne correspondent à aucune route : avec plusieurs
// layouts racine (un par langue), Next ne sait pas lequel utiliser.
export const metadata: Metadata = { ...rootMetadata, ...notFoundMetadata };

export default function GlobalNotFound() {
  return (
    <RootShell lang="fr">
      <NotFound />
    </RootShell>
  );
}
