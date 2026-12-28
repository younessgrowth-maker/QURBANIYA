"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Button from "@/components/ui/Button";
import WaitlistForm from "@/components/forms/WaitlistForm";
import { Zap } from "lucide-react";
import { useInventory } from "@/components/providers/InventoryProvider";
import { BOOKING_START_LABEL, PRICE_AMOUNT } from "@/lib/constants";

export default function CTAFinal() {
  const { phase, isWaitlist, waitlistYear } = useInventory();
  return (
    <section className="relative overflow-hidden py-12 md:py-16 lg:py-20 px-5">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-primary-light animated-gradient-bg" style={{ backgroundSize: "200% 200%" }} />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/8 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/10 rounded-full blur-[80px]" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        className="relative z-10 max-w-3xl mx-auto text-center"
      >
        <motion.div
          variants={{
            hidden: { opacity: 0, scale: 0 },
            visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200 } },
          }}
          className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center mx-auto mb-6"
        >
          <Zap size={22} className="text-white fill-current" />
        </motion.div>

        <motion.h2
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
          }}
          className="font-playfair font-bold text-3xl md:text-5xl mb-4 text-white"
        >
          {isWaitlist ? `Aïd ${waitlistYear} : ` : "Ne manquez pas "}
          <span className="text-gold-light">
            {isWaitlist ? "soyez prévenu de l'ouverture" : "votre sacrifice"}
          </span>
        </motion.h2>
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
          }}
          className="text-white/70 text-lg mb-10 max-w-xl mx-auto font-light"
        >
          {phase === "upcoming"
            ? `Les réservations ouvrent le ${BOOKING_START_LABEL}, à ${PRICE_AMOUNT} € tout inclus. Laissez votre email : nous vous prévenons dès l'ouverture.`
            : isWaitlist
            ? "Le nombre de moutons est limité. Laissez votre email : nous vous prévenons dès l'ouverture des réservations."
            : "Le nombre de moutons est limité. Réservez maintenant pour être sûr d'avoir le vôtre le jour J."}
        </motion.p>
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
          }}
        >
          {isWaitlist ? (
            <WaitlistForm source="accueil" year={waitlistYear} />
          ) : (
            <Link href="/commander">
              <Button size="lg" variant="secondary" className="text-lg px-10 py-5 uppercase glow-pulse">
                {`Réserver mon sacrifice — ${PRICE_AMOUNT}€`}
              </Button>
            </Link>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
