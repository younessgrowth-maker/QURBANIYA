import RootShell, { rootMetadata } from "@/components/layout/RootShell";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = rootMetadata;

// Les pages sont pré-rendues puis régénérées au plus toutes les 5 minutes :
// les textes qui dépendent de la date (compte à rebours, ouverture des
// commandes) et du stock ne restent pas figés à la date du déploiement.
export const revalidate = 300;

export default function ArLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell lang="ar" dir="rtl">
      <div>
        <Header />
        <main className="min-h-screen bg-bg-primary pt-24 pb-16">{children}</main>
        <Footer />
      </div>
    </RootShell>
  );
}
