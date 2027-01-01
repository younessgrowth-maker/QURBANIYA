import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import VideoFinder from "@/components/orders/VideoFinder";
import { AID_YEAR } from "@/lib/constants";

export const metadata: Metadata = {
  title: "فيديو أضحيتي",
  description:
    `شاهد فيديو أضحيتك لعيد الأضحى ${AID_YEAR} أو تابع حجزك ببريدك الإلكتروني ورقم الحجز.`,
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
              عيد الأضحى {AID_YEAR}
            </span>
            <h1 className="text-3xl md:text-4xl font-black mb-3">
              حجزي <span className="text-gold">والفيديو</span>
            </h1>
            <p className="text-text-muted leading-relaxed">
              اكتب البريد الإلكتروني الذي حجزت به ورقم الحجز لمشاهدة الفيديو أو
              معرفة حالة حجزك.
            </p>
          </div>
          <VideoFinder />
        </div>
      </main>
      <Footer />
    </>
  );
}
