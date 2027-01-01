import {
  AID_YEAR,
  MAX_QUANTITY_PER_ORDER,
  NEXT_AID_YEAR,
  PRICE_AMOUNT,
  VIDEO_GUARANTEE_DAYS,
} from "@/lib/constants";
import type { Faq } from "@/lib/faq";
import { aidLabel, bookingStartLabel, orderCutoffLabel } from "@/lib/locale-dates";

// Version anglaise de lib/faq.ts : mêmes faits, à modifier en même temps.
export const FAQS_EN: Faq[] = [
  {
    q: "Is the sacrifice really in line with the Sunnah?",
    a: "Yes. It is performed by a qualified sheikh following strict Islamic rules: an eligible animal, facing the Qibla, mentioning the name of Allah, and treating the animal with respect.",
  },
  {
    q: "How old are your sheep?",
    a: "All our sheep are over one year old. They therefore meet the age condition of the four schools: one full year for the Maliki and Shafi‘i schools, six months for the Hanbali school, and for the Hanafi school if the animal looks one year old.",
  },
  {
    q: "Where does the sacrifice take place, and will I receive the meat?",
    a: "The sacrifice takes place in Madagascar. You do not receive any meat: all of it is distributed there, to families in need. You receive the video of your sacrifice, with your name, by email.",
  },
  {
    q: "Can I order from any country?",
    a: "Yes. You order online and pay in euros by card, wherever you live. Your sacrifice is done in Madagascar and the video is sent by email.",
  },
  {
    q: "Can I have someone else do my sacrifice, in another country?",
    a: "Yes, the four Sunni schools allow you to delegate it. Scholars differ on having it done in another country: some accept it, especially where the need is greater, others advise sacrificing where you live. If in doubt, ask your imam.",
  },
  {
    q: "How do I receive the video proof?",
    a: "You receive the video with your name by email once the sacrifice is done, and on WhatsApp when possible. We aim for Eid day, and at the latest during the 3 days that follow, depending on the area and on what happens on site. The video shows the sacrifice of your own sheep. Check your email address carefully when you order, and look in your spam folder. You can also find your video on the “My order and video” page.",
  },
  {
    q: "What if I do not receive my video?",
    a: `We refund you in full. If your video is still not available on ${aidLabel("en", "full", VIDEO_GUARANTEE_DAYS)}, ${VIDEO_GUARANTEE_DAYS} days after Eid, write to support@qurbaniya.fr. If you ordered several sheep, we refund each one whose video is missing. First check your spam folder and the “My order and video” page.`,
  },
  {
    q: "Can I order for someone else?",
    a: "Of course. When you order, you give the name of the person the sacrifice is for (niyyah). You can order for yourself, for your family, or as sadaqah.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "Bank card (Visa, Mastercard), Apple Pay or Google Pay. Payment is secured by Stripe and charged in euros.",
  },
  {
    q: "What happens to the meat?",
    a: "It is distributed on site to families in need, in line with Islamic tradition. Each sheep feeds up to 30 people, or about 5 families.",
  },
  {
    q: "Can I cancel my order?",
    a: "Yes, as long as the sacrifice has not been done. Contact us as soon as possible at support@qurbaniya.fr or on WhatsApp and we will refund you in full. Once the sheep has been sacrificed, you can no longer cancel.",
  },
  {
    q: "What if I change my mind?",
    a: `No problem. As long as the sacrifice has not been done, write to support@qurbaniya.fr and we will find a solution: change the intention or the name, refund you, or move your order to ${NEXT_AID_YEAR}.`,
  },
  {
    q: "How can I be sure my sacrifice is done properly?",
    a: "It is performed by a sheikh qualified in Islamic sciences, following the strict rules of the Sunnah. You receive a video with your name that shows the whole process.",
  },
  {
    q: "Should I avoid shaving or cutting my nails before the sacrifice?",
    a: "According to the hadith reported by Muslim (from Umm Salama), whoever intends to sacrifice should not cut their hair or nails from 1 Dhul Hijjah until the sacrifice is done. In practice, once you receive your video, the sacrifice has been done in your name and you can shave or cut them. This is strongly recommended (mustahabb) in the Maliki, Hanafi and Shafi'i schools, and obligatory in the Hanbali school. For an answer specific to your madhhab, please ask a scholar you trust.",
  },
  {
    q: "My sheep looks like a goat on the video. Is that normal?",
    a: "Yes, quite normal. Our sacrifices take place in Madagascar, where the local sheep is a tropical breed with very short hair, unlike woolly European sheep such as the Merino. It can look like a goat if you are used to thick wool, but it is a sheep: the tail hangs down, and there is no goatee. Your sacrifice is in line with the Sunnah: all Islamic schools accept sheep of any breed for qurbani.",
  },
  {
    q: "When will I receive my video?",
    a: "We do our best to perform your sacrifice and film your video on Eid day. Depending on the village and on what happens on site, it can take until the 3 days after Eid (the days of tashriq), when the sacrifice is still fully valid. When you receive your video, your sacrifice has been done in your name.",
  },
  {
    q: "Can I order for several people?",
    a: `Yes. One order can include up to ${MAX_QUANTITY_PER_ORDER} sheep, each in the name of the person you choose. Each sacrifice is filmed separately.`,
  },
  {
    q: `When should I order for Eid ${AID_YEAR}?`,
    a: `Orders open on ${bookingStartLabel("en")} and close on ${orderCutoffLabel("en")}, while sheep are available.`,
  },
  {
    q: `When is Eid al-Adha ${AID_YEAR}?`,
    a: `Eid al-Adha ${AID_YEAR} is expected on ${aidLabel("en")}, to be confirmed by the sighting of the moon. It is followed by the 3 days of tashriq, from ${aidLabel("en", "short", 1)} to ${aidLabel("en", "short", 3)}.`,
  },
  {
    q: "How much does an online qurbani cost?",
    a: `€${PRICE_AMOUNT} per sheep. The price covers the sheep, the sacrifice, the video with your name and the distribution of the meat.`,
  },
  {
    q: "Is the sacrifice obligatory at Eid?",
    a: "In the Hanafi school it is obligatory (wajib) for those who can afford it. In the Maliki, Shafi'i and Hanbali schools it is a strongly recommended sunnah (sunnah mu'akkadah).",
  },
];
