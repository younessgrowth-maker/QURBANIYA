import { aidDateFr } from "@/lib/constants";

// Sources des pages de dates (/blog/date-aid-al-adha, /blog/tabaski,
// /blog/jour-arafat). À relire à chaque édition, et début du mois de l'Aïd
// quand la date officielle est annoncée : remplacer alors « prévu » par
// « confirmé » dans ces trois pages.
export const DATE_SOURCES = {
  ummAlQura: {
    label: "Calendrier Umm al-Qura, université d'Utrecht",
    url: "https://webspace.science.uu.nl/~gent0113/islam/ummalqura_principal.htm",
  },
  cfcm: {
    label: "Oumma",
    url: "https://oumma.com/aid-el-kebir-2027/",
  },
  gmp2026: {
    label: "Communiqué de la Grande Mosquée de Paris du 18 mai 2026, cité par ObservAlgérie",
    url: "https://observalgerie.com/2026/05/18/misc/aid-al-adha-2026-la-grande-mosquee-de-paris-annonce-la-date-officielle/",
  },
  senegal28: {
    label: "Le Soleil, 18 mai 2026",
    url: "https://lesoleil.sn/actualites/societe-fait-divers/tabaski-sera-celebree-le-jeudi-28-mai/",
  },
  senegal27: {
    label: "Seneweb",
    url: "https://seneweb.com/fr/news/Religion/tabaski-2026-la-cms-fixe-la-celebration-pour-le-mercredi-27-mai_n_492815.html",
  },
  ramadanCfcm: {
    label: "Communiqué du CFCM du 16 décembre 2026, cité par SaphirNews",
    url: "https://www.saphirnews.com/Ramadan-2027-le-CFCM-annonce-les-dates-du-debut-du-mois-de-jeune-et-de-l-Aid-el-Fitr_a31419.html",
  },
  coteIvoire: {
    label: "Fraternité Matin",
    url: "https://www.fratmat.info/article/2642062/societe/tabaski-2026-le-cosim-et-le-codiss-annoncent-la-celebration-le-mercredi-27-mai-en-cote-divoire",
  },
} as const;

/** Si le croissant n'est pas vu, tout est décalé d'un jour. */
export const AID_ALT_WEEKDAY = aidDateFr(1, "weekday"); // lundi 17 mai
export const ARAFAT_WEEKDAY = aidDateFr(-1, "weekday"); // samedi 15 mai
export const ARAFAT_LONG = aidDateFr(-1, "long");

// Ramadan et Aïd el-Fitr de l'édition : calendrier Umm al-Qura, confirmés en
// France par le CFCM le 16 décembre 2026. À changer à chaque édition.
export const RAMADAN_START_ISO = "2027-02-08";
export const EID_FITR_ISO = "2027-03-09";
