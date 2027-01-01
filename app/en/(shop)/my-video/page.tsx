import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import VideoFinder from "@/components/orders/VideoFinder";
import { AID_YEAR } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Find my qurbani video",
  description:
    `Find your Eid al-Adha ${AID_YEAR} qurbani video, or follow your order, with your email and order number.`,
  robots: { index: false, follow: false }, // page privée (donnée perso)
};

export default function MyVideoPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-bg-primary pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] mb-2 block font-inter">
              Eid al-Adha {AID_YEAR}
            </span>
            <h1 className="text-3xl md:text-4xl font-black mb-3">
              My order and <span className="text-gold">my video</span>
            </h1>
            <p className="text-text-muted leading-relaxed">
              Enter the email you used to order and your order number to watch your
              video or see where your order is.
            </p>
          </div>
          <VideoFinder />
        </div>
      </main>
      <Footer />
    </>
  );
}
