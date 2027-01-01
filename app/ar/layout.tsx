import RootShell, { intlMetadata } from "@/components/layout/RootShell";

export const metadata = intlMetadata;

// Les pages sont pré-rendues puis régénérées au plus toutes les 5 minutes :
// les textes qui dépendent de la date (compte à rebours, ouverture des
// commandes) et du stock ne restent pas figés à la date du déploiement.
export const revalidate = 300;

// En-tête et pied de page sont posés par chaque groupe : (home) et (blog) dans
// leur layout, (shop) dans chaque page, comme en français.
export default function ArLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ar" dir="rtl">{children}</RootShell>;
}
