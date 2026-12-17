import RootShell, { rootMetadata } from "@/components/layout/RootShell";

export const metadata = rootMetadata;

// Les pages sont pré-rendues puis régénérées au plus toutes les 5 minutes :
// les textes qui dépendent de la date (compte à rebours, ouverture des
// commandes) et du stock ne restent pas figés à la date du déploiement.
export const revalidate = 300;

export default function FrRootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fr">{children}</RootShell>;
}
