import { HERD_IMAGE } from "@/components/blog/GuidePage";
import { AID_HIJRI_YEAR, AID_YEAR, PRICE_AMOUNT, VIDEO_GUARANTEE_DAYS } from "@/lib/constants";
import { eidDates, SRC, SUNSETS, UPDATED } from "./shared";
import type { Guide, LandingMeta } from "./types";

const ABROAD =
  "Scholars differ on having the sacrifice done in another country: some accept it, especially where the need is greater, others advise sacrificing where you live. If in doubt, ask your imam.";

/** L'accueil anglais est l'accueil complet (components/sections/HomeSections). */
export function landing(): LandingMeta {
  return {
    title: `Online Qurbani for Eid ${AID_YEAR}, with a Video in Your Name`,
    description: `Have your Eid al-Adha ${AID_YEAR} sacrifice done in your name in Madagascar: €${PRICE_AMOUNT} all included, a video with your name, meat given to families in need.`,
    blogTitle: "Eid al-Adha guides",
    blogDescription: "Dates, prices in France, the day of Arafah and how to delegate your sacrifice. Short pages, with sources.",
  };
}

export function guides(): Guide[] {
  const d = eidDates("en-GB");
  const countdown = d.daysLeft > 1 ? [`**${d.daysLeft} days to go** before Eid ${AID_YEAR}.`] : [];
  return [
    {
      slug: "date-aid-al-adha",
      title: `Eid al-Adha ${AID_YEAR} date in France: ${d.eid}`,
      description: `Eid al-Adha ${AID_YEAR} is expected on ${d.eidLong} in France, to be confirmed. Day of Arafah, days of sacrifice, countdown and next dates.`,
      breadcrumb: "Eid al-Adha date",
      category: "Dates",
      h1: [`Eid al-Adha ${AID_YEAR}: expected on`, d.eidLong],
      brief: [
        `**Eid al-Adha: ${d.eid}**, to be confirmed. ${d.alt} is still possible.`,
        `**Day of Arafah: ${d.arafah}**, the day before.`,
        ...countdown,
      ],
      sections: [
        {
          id: "calendar",
          h2: `Eid ${AID_YEAR} calendar`,
          blocks: [
            {
              table: {
                head: ["Expected date", `Day (year ${AID_HIJRI_YEAR})`],
                rows: [
                  [d.day(-9), "1 Dhul Hijjah, start of the month"],
                  [d.arafah, "9 Dhul Hijjah, day of Arafah"],
                  [d.eid, "10 Dhul Hijjah, Eid al-Adha: prayer, then sacrifice"],
                  [d.day(1), "11 Dhul Hijjah, 1st day of tashriq"],
                  [d.day(2), "12 Dhul Hijjah, 2nd day of tashriq"],
                  [d.day(3), "13 Dhul Hijjah, 3rd day of tashriq"],
                ],
              },
            },
            "In the Shafi'i school you can sacrifice until 13 Dhul Hijjah. The Hanafi, Maliki and Hanbali schools stop one day earlier, on the 12th.",
          ],
        },
        {
          id: "confirmed",
          h2: "Is the date confirmed?",
          blocks: [
            `Not yet. This date comes from the official Saudi calendar, which is calculated in advance ([Umm al-Qura calendar, Utrecht University](${SRC.ummAlQura})). The final date depends on when the month of Dhul Hijjah begins. If it begins one day later, Eid moves to ${d.alt}.`,
            `In France, the French Council of the Muslim Faith (CFCM) has so far followed the Saudi announcement for this Eid ([Oumma, in French](${SRC.cfcm})). In 2026, the Grand Mosque of Paris announced the date on 18 May, for 27 May ([ObservAlgérie, in French](${SRC.gmp2026})).`,
          ],
        },
        "booking",
        {
          id: "next",
          h2: "Next Eid al-Adha dates",
          blocks: [
            { table: { head: ["Year", "Date"], rows: [["2026", "Wednesday 27 May (celebrated)"], ["2027", "Sunday 16 May (expected)"], ["2028", "Friday 5 May (expected)"], ["2029", "Tuesday 24 April (expected)"], ["2030", "Saturday 13 April (expected)"]] } },
            `Expected dates come from the [Umm al-Qura calendar](${SRC.ummAlQura}) and may move by one day.`,
          ],
        },
      ],
      faq: [
        { q: `When is Eid al-Adha ${AID_YEAR} in France?`, a: `It is expected on ${d.eidLong}. It could move to ${d.alt}. The date is confirmed about ten days before.` },
        { q: "Why does the date change every year?", a: "Eid falls on 10 Dhul Hijjah. The Islamic calendar follows the moon and is 10 to 12 days shorter than the solar year, so Eid comes earlier each year." },
        { q: "Is Eid al-Adha a public holiday in France?", a: "No. In 2027, though, it is expected on Whit Sunday, and the next day, Monday 17 May, is a public holiday." },
        { q: "What time is the Eid prayer?", a: "In the morning, after sunrise and before midday. Each mosque sets its own time, so check with yours a few days before. The sacrifice comes after the prayer." },
      ],
      publishedIso: "2026-03-15",
      updatedIso: UPDATED,
    },
    {
      slug: "jour-arafat",
      title: `Day of Arafah ${AID_YEAR}: ${d.arafah}, fasting date`,
      description: `The day of Arafah ${AID_YEAR} is expected on ${d.arafahLong}, the day before Eid al-Adha. Who fasts, sunset times in France, and what to say.`,
      breadcrumb: "Day of Arafah",
      category: "Religious guide",
      h1: [`Day of Arafah ${AID_YEAR}: expected on`, d.arafahLong],
      brief: [
        `**Arafah: ${d.arafah}**, to be confirmed, the day before Eid al-Adha.`,
        "**Fasting is recommended** if you are not on Hajj, from dawn to sunset.",
        "**No fasting afterwards**: not on Eid day, nor on the three days after it.",
      ],
      sections: [
        {
          id: "date",
          h2: "Which date should you follow?",
          blocks: [
            `The day of Arafah is 9 Dhul Hijjah, when pilgrims gather at Arafat, near Makkah. The Saudi calendar puts Eid on ${d.eid}, so Arafah falls on ${d.arafah} ([Umm al-Qura calendar](${SRC.ummAlQura})).`,
            "The date will be confirmed about ten days before. Check with your mosque before you plan your fast.",
          ],
        },
        {
          id: "fasting",
          h2: "Fasting on the day of Arafah",
          blocks: [
            { quote: "The Prophet ﷺ said he hoped that fasting on the day of Arafah would expiate the sins of the past year and of the coming year.", source: "Reported by Muslim (no. 1162), from Abu Qatada" },
            "The rules are those of any fast: no food, drink or intimacy from dawn (Fajr) to sunset (Maghrib). Sunset on 15 May, calculated to within a few minutes:",
            { table: { head: ["City", "Sunset"], rows: Object.entries(SUNSETS) } },
            "Dawn times vary with the method used. Follow your mosque's timetable.",
          ],
        },
        {
          id: "dua",
          h2: "What to say and do that day",
          blocks: [
            { quote: "The best supplication is that of the day of Arafah. The hadith then gives these words: La ilaha illa Allah, wahdahu la sharika lah, lahu-l-mulk wa lahu-l-hamd, wa huwa 'ala kulli shay'in qadir.", source: "Reported by Tirmidhi (no. 3585)" },
            { ul: ["Make du'a for yourself and your family, especially late in the day.", "Ask for forgiveness, read the Qur'an, give charity.", "If you cannot fast (illness, travel, periods, breastfeeding), all of this is still open to you."] },
          ],
        },
        "booking",
      ],
      faq: [
        { q: `When do I fast for Arafah in ${AID_YEAR}?`, a: `On ${d.arafahLong}, if Eid is confirmed for ${d.eid}. Arafah is always the day before Eid: if Eid moves by one day, so does the fast.` },
        { q: "Is it obligatory?", a: "No. It is strongly recommended for those who are not on Hajj. It is not a sin to leave it." },
        { q: "Can I fast on Arafah when it falls on a Saturday?", a: "Most scholars say yes: you fast because it is Arafah, not because it is Saturday. Some advise adding the day before. If in doubt, ask your imam." },
        { q: "Do I need to fast the days before as well?", a: "No. Fasting the first days of Dhul Hijjah is recommended, but you can fast the day of Arafah alone." },
      ],
      publishedIso: "2026-05-24",
      updatedIso: UPDATED,
    },
    {
      slug: "tabaski",
      title: `Tabaski ${AID_YEAR}: ${d.eid}, date to be confirmed`,
      description: `Tabaski ${AID_YEAR} is expected on ${d.eidLong}. Why the date can differ between France, Senegal and Côte d'Ivoire, and how to sacrifice from France.`,
      breadcrumb: "Tabaski",
      category: "Dates",
      h1: [`Tabaski ${AID_YEAR}: expected on`, d.eidLong],
      brief: [
        `**Tabaski: ${d.eid}**, to be confirmed. ${d.alt} is still possible.`,
        `**Day of Arafah: ${d.arafah}**, the day before.`,
        "The date can differ by one day between France and your home country.",
      ],
      sections: [
        {
          id: "countries",
          h2: "Why does the date differ between countries?",
          blocks: [
            "Tabaski is the West African name for Eid al-Adha, on 10 Dhul Hijjah. Some countries follow the Saudi announcement, others wait to see the crescent at home. In 2026, this gave:",
            {
              table: {
                head: ["Country", "Tabaski 2026"],
                rows: [
                  ["France", `27 May ([Grand Mosque of Paris](${SRC.gmp2026}))`],
                  ["Côte d'Ivoire", `27 May ([Fraternité Matin](${SRC.coteIvoire}))`],
                  ["Senegal", `28 May for the national commission ([Le Soleil](${SRC.senegal28})), 27 May for the Coordination of Muslims ([Seneweb](${SRC.senegal27}))`],
                ],
              },
            },
            `For ${AID_YEAR}, each country will confirm its date about ten days before.`,
          ],
        },
        {
          id: "france",
          h2: "Celebrating Tabaski from France",
          blocks: [
            "If you are not travelling home, you have three options:",
            {
              ul: [
                "**Send money to a relative**, who buys the sheep and sacrifices in your name. Your family eats the meat.",
                "**Use an approved abattoir in France.** You keep the meat. Sacrificing at home is illegal.",
                `**Use a service.** With Qurbaniya, the sacrifice is done in your name in Madagascar and the meat is given out there. You receive a video with your name, for €${PRICE_AMOUNT}.`,
              ],
            },
          ],
        },
        "booking",
      ],
      faq: [
        { q: `When is Tabaski ${AID_YEAR}?`, a: `It is expected on ${d.eidLong}, depending on the moon. ${d.alt} is still possible.` },
        { q: "Are Tabaski and Eid al-Adha the same?", a: "Yes. Tabaski is the usual name in West Africa, for example in Senegal, Mali, Côte d'Ivoire and Guinea." },
        { q: "Does Qurbaniya sacrifice in Senegal or Mali?", a: "No. Our sacrifices take place in Madagascar, and the meat is given to families in need there." },
        { q: "Can I have someone else do my sacrifice?", a: `Yes, the four Sunni schools allow it. ${ABROAD}` },
      ],
      publishedIso: "2026-05-11",
      updatedIso: UPDATED,
    },
    {
      slug: "prix-mouton-aid",
      title: `Sheep prices in France for Eid ${AID_YEAR}: what to expect`,
      description: `How much is a sheep in France? €250 to €400 for a whole animal at Eid 2026, prices per kilo, and what to check before you compare.`,
      breadcrumb: "Sheep prices in France",
      category: "Prices",
      h1: ["Sheep prices in France:", `how much to plan for Eid ${AID_YEAR}`],
      brief: [
        "**A whole animal in France: €250 to €400** at Eid 2026, from the prices we found.",
        "**Per kilo: €9.80** of carcass at the abattoir in November 2026, and €16 at a butcher's in May.",
        `**A sacrifice delegated to Madagascar: €${PRICE_AMOUNT}** with Qurbaniya. The meat is given out there.`,
      ],
      sections: [
        {
          id: "prices",
          h2: "Prices at Eid 2026",
          blocks: [
            "There is no official price. These were advertised or quoted by sellers in France:",
            {
              table: {
                head: ["Animal", "Seller", "Price"],
                rows: [
                  ["Whole lamb", `Butcher, Clermont-Ferrand ([France 3](${SRC.france3}))`, "€250"],
                  ["Whole sheep", `Butcher, Clermont-Ferrand ([France 3](${SRC.france3}))`, "€350"],
                  ["Whole lamb, about 25 kg", `Butcher, Gerzat ([France 3](${SRC.france3}))`, "about €400"],
                  ["Eid lamb", `Halal abattoir, online ([Abattoir-halal.com](${SRC.abattoir}))`, "€360 to €390"],
                  ["Eid lamb", `Farm, Mitry-Mory ([La ferme des 3 frères](${SRC.ferme}))`, "€360 to €400"],
                ],
              },
            },
            "This gives an idea, not a national average. Weight, slaughter and cutting are not always stated: ask before you compare.",
          ],
        },
        {
          id: "live",
          h2: "Buying a live sheep",
          blocks: [
            `The carcass is about 45 to 50% of the live weight. A 45 kg lamb gives 20 to 22 kg, worth about €195 to €220 at the November 2026 abattoir price ([Interbev](${SRC.interbev})). The seller's margin, transport and slaughter come on top.`,
            `In France you cannot sacrifice at home. Slaughter outside an approved abattoir can lead to 6 months in prison and a €15,000 fine ([Mayenne prefecture](${SRC.mayenne})). The ministry lists the temporary abattoirs approved for Eid ([Ministry of Agriculture](${SRC.ministere})).`,
          ],
        },
        "booking",
        {
          id: "compare",
          h2: "What to ask before you choose",
          blocks: [
            {
              ul: [
                "**Halal butcher**: is the animal sacrificed in your name, on which day, and is cutting included?",
                "**Farm or abattoir**: is it approved, when do you collect, and what does the price cover?",
                "**Sacrifice abroad**: what proof do you get, and who receives the meat? You will not receive any yourself.",
              ],
            },
          ],
        },
      ],
      faq: [
        { q: `What will a sheep cost for Eid ${AID_YEAR}?`, a: `The first two sellers we found in January 2027 advertise €280 to €420 per animal, sometimes with slaughter on top. Another guide is the abattoir price: €9.80 per kilo in November 2026, 7% more than a year earlier.` },
        { q: "Why does a delegated sacrifice cost less?", a: `The animal is raised and sacrificed in Madagascar, and the meat is given out there. The price of €${PRICE_AMOUNT} covers the sheep, the sacrifice, the video and the distribution.` },
        { q: "Can I sacrifice at home in France?", a: "No. You must use an approved abattoir." },
      ],
      publishedIso: "2026-03-05",
      updatedIso: UPDATED,
    },
    {
      slug: "sacrifice-aid-en-ligne-comment-ca-marche",
      title: "Online qurbani: how it works, step by step",
      description: `How to have your Eid sacrifice done in your name: steps, video proof, price (€${PRICE_AMOUNT}), cancellation, and what scholars say.`,
      breadcrumb: "Online qurbani",
      category: "Practical guide",
      h1: ["Online qurbani:", "how it works"],
      brief: [
        "You order online and give the name for the sacrifice.",
        "A sheikh does the sacrifice in Madagascar, and the meat is given to families in need.",
        `You receive a video with your name by email. Price: **€${PRICE_AMOUNT}, all included**.`,
      ],
      sections: [
        {
          id: "steps",
          h2: "The four steps",
          blocks: [
            {
              ul: [
                "**You order.** You give the name for the sacrifice and pay by card.",
                "**We set aside a sheep** that meets the conditions of the sacrifice.",
                "**The sacrifice is done** after the Eid prayer, by a qualified sheikh who says the name you gave.",
                "**You receive your video** by email. We aim for Eid day, and at the latest within the three days that follow.",
              ],
            },
          ],
        },
        {
          id: "check",
          h2: "7 questions to ask before you pay",
          blocks: [
            "Ask any service, including ours. A vague answer is a good reason not to pay.",
            {
              ul: [
                "**Who takes your money?** Look for the company name and check it in the official register. We are a French company.",
                "**In which country is the sacrifice done?** It should be written before you pay. Ours is in Madagascar.",
                "**How old is the animal?** The minimum age depends on the school you follow. All our sheep are over one year old.",
                "**Is the sacrifice filmed in your name?** A group video does not show your sheep. We film each sacrifice separately.",
                "**Is the video included in the price?** Some services charge extra. With us it is included.",
                "**What if you cancel?** Look for the written rule. With us you get a full refund as long as the sacrifice has not been done.",
                `**What if no video arrives?** Ask for a deadline. With us, if there is no video ${VIDEO_GUARANTEE_DAYS} days after Eid, you get a full refund.`,
              ],
            },
          ],
        },
        {
          id: "valid",
          h2: "Is it valid to delegate your sacrifice?",
          blocks: [
            "Yes, the four Sunni schools allow you to ask someone else to do it (tawkil). During his farewell pilgrimage, the Prophet ﷺ had Ali complete the sacrifices he had started.",
            ABROAD,
          ],
        },
        "booking",
        {
          id: "conditions",
          h2: "The conditions of the sacrifice",
          blocks: [
            {
              ul: [
                "The animal is old enough and has no visible defect.",
                "The sacrifice is done after the Eid prayer, within the days allowed.",
                "The name of Allah is said at the time of the sacrifice.",
              ],
            },
          ],
        },
      ],
      faq: [
        { q: "Can I order for someone else?", a: "Yes. You choose the name when you order, and the sacrifice is done in that person's name." },
        { q: "Can I cancel?", a: "Yes. You get a full refund as long as the sacrifice has not been done." },
        { q: "Do I receive any meat?", a: "No. All of it is given to families in need in Madagascar." },
        { q: "Why does the sheep look like a goat in the video?", a: "Local sheep in Madagascar have very short hair and no wool, so they can look like goats. They are sheep." },
      ],
      publishedIso: "2026-03-10",
      image: {
        ...HERD_IMAGE,
        alt: "Herd of short-haired brown, black and white sheep in Madagascar",
        caption: "Our sheep in Madagascar before Eid 2026. They have short hair and no wool.",
      },
      updatedIso: "2027-01-01",
    },
  ];
}
