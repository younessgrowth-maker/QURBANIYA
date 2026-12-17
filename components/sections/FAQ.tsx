"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";
import { whatsappUrl, NEXT_AID_YEAR } from "@/lib/constants";

const faqs = [
  {
    q: "Le sacrifice est-il vraiment conforme à la Sunnah ?",
    a: "Oui. Le sacrifice est effectué par un cheikh diplômé, selon les règles islamiques strictes : animal éligible, orientation vers la Qibla, mention du nom d'Allah, et respect de l'animal.",
  },
  {
    q: "Comment reçois-je la preuve vidéo ?",
    a: "Vous recevez votre vidéo nominative directement par WhatsApp une fois le sacrifice accompli — nous visons le jour de l'Aïd, et au plus tard durant les 3 jours de l'Aïd selon la zone et les imprévus sur place. La vidéo montre le sacrifice de votre mouton spécifiquement. Assurez-vous que votre numéro WhatsApp est correct lors de la commande.",
  },
  {
    q: "Puis-je commander pour quelqu'un d'autre ?",
    a: "Absolument. Lors de la commande, vous indiquez le nom de la personne pour laquelle le sacrifice est effectué (niyyah). Vous pouvez commander pour vous-même, votre famille, ou en sadaqa.",
  },
  {
    q: "Quels sont les moyens de paiement acceptés ?",
    a: "Nous acceptons la carte bancaire (Visa, Mastercard) via Stripe. Le paiement est 100% sécurisé.",
  },
  {
    q: "Que devient la viande après le sacrifice ?",
    a: "La viande est distribuée aux familles nécessiteuses sur place, conformément à la tradition islamique. Chaque mouton permet de nourrir jusqu'à 30 personnes, soit environ 5 familles.",
  },
  {
    q: "Puis-je annuler ma commande ?",
    a: "Oui, tant que le sacrifice n'a pas encore été effectué. Contactez-nous au plus vite par email à support@qurbaniya.fr ou WhatsApp et nous procédons au remboursement intégral. Une fois le mouton sacrifié le jour de l'Aïd, l'annulation n'est plus possible.",
  },
  {
    q: "Et si je change d'avis ?",
    a: `Pas de souci. Tant que le sacrifice n'a pas eu lieu, contactez-nous à support@qurbaniya.fr et nous trouvons une solution (modification d'intention/de niyyah, remboursement, report sur ${NEXT_AID_YEAR}).`,
  },
  {
    q: "Comment être sûr que mon sacrifice est bien fait ?",
    a: "Le sacrifice est effectué par un cheikh diplômé en sciences islamiques, selon les règles strictes de la Sunnah. Vous recevez une vidéo nominative montrant l'intégralité du processus.",
  },
  {
    q: "Dois-je éviter de me raser ou couper mes ongles avant le sacrifice ?",
    a: "Selon le hadith rapporté par Muslim (d'Oumm Salama), celui qui souhaite faire un sacrifice doit s'abstenir de couper ses cheveux et ses ongles à partir du 1er Dhul Hijjah, jusqu'à ce que son sacrifice soit effectué. Concrètement : dès que vous recevez votre vidéo nominative (signe que le sacrifice a été accompli en votre nom), vous pouvez vous raser/couper en toute tranquillité. Cette abstention est fortement recommandée (mustahabb) selon les écoles malikite/hanafite/shafi'ite, et obligatoire selon l'école hanbalite. Pour une réponse selon votre madhhab spécifique, nous vous invitons à consulter un cheikh de référence.",
  },
  {
    q: "Mon mouton sur la vidéo ressemble à une chèvre, est-ce normal ?",
    a: "Oui, c'est tout à fait normal. Nos sacrifices sont effectués à Madagascar par notre cheikh, où la race ovine locale est une race tropicale à pelage très court — contrairement aux moutons européens type Mérinos avec leur grosse toison de laine. Cette race tropicale (présente également en Afrique de l'Ouest, au Maghreb pour le Mouloud) peut visuellement ressembler à une chèvre pour un œil habitué aux moutons à laine épaisse. Mais ce sont bien des ovins : queue qui pend vers le bas, absence de barbiche caractéristique, morphologie ovine confirmée. Religieusement, votre sacrifice est conforme à la Sunnah — toutes les écoles islamiques reconnaissent les ovins de toutes races comme animal valide pour le qurbani.",
  },
  {
    q: "Quand vais-je recevoir ma vidéo ?",
    a: "Nous faisons notre maximum pour que votre sacrifice et votre vidéo nominative soient réalisés le jour de l'Aïd. Selon la zone du village où nous intervenons et les imprévus rencontrés sur place, cela peut toutefois prendre jusqu'aux 3 jours de l'Aïd (les jours de Tashriq), période durant laquelle le sacrifice reste pleinement valide. Dès que vous recevez votre vidéo par WhatsApp, c'est le signe que votre sacrifice a bien été accompli en votre nom.",
  },
  {
    q: "Puis-je commander pour plusieurs personnes ?",
    a: "Oui ! Vous pouvez passer plusieurs commandes avec des noms différents pour chaque sacrifice. Chaque sacrifice est filmé individuellement.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <SectionWrapper id="faq">
      <SectionTitle
        title="QUESTIONS FRÉQUENTES"
        accent="FRÉQUENTES"
        subtitle="Tout ce que vous devez savoir avant de commander."
      />
      <div className="max-w-3xl mx-auto space-y-3">
        {/* BUG FIX 26/05 : on supprime l'animation `whileInView` qui causait
            un bug critique mobile — Framer Motion ne déclenchait l'animation
            que pour le 1er item, laissant les 9 suivants à opacity:0 (stuck
            initial state). La page FAQ apparaissait quasi vide sur mobile
            avec seulement 1 question visible. L'animation cosmétique ne vaut
            pas le risque, on rend les items directement visibles. */}
        {faqs.map((faq, i) => (
          <div
            key={i}
            className={cn(
              "bg-white rounded-xl overflow-hidden transition-all duration-300",
              "shadow-[0_1px_8px_rgba(44,36,24,0.04)]",
              openIndex === i ? "shadow-[0_4px_20px_rgba(44,36,24,0.08)] border border-gold/20" : "border border-gray-100"
            )}
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-bg-tertiary/30 transition-colors"
            >
              <span className="font-semibold text-text-primary pr-4">{faq.q}</span>
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300",
                openIndex === i ? "bg-gold text-white rotate-180" : "bg-bg-tertiary text-text-muted-light"
              )}>
                <ChevronDown size={16} />
              </div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="px-6 pb-5 text-text-muted leading-relaxed">{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* WhatsApp CTA */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="max-w-3xl mx-auto mt-8 text-center"
      >
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald hover:text-emerald-light transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
          </svg>
          Une autre question ? Écrivez-nous sur WhatsApp →
        </a>
      </motion.div>
    </SectionWrapper>
  );
}
