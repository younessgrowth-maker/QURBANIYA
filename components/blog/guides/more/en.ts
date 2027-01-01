import { AID_YEAR, MAX_QUANTITY_PER_ORDER, PRICE_AMOUNT } from "@/lib/constants";
import { FIQH_SOURCES as S } from "@/lib/fiqh-sources";
import { blogArticlePath } from "@/lib/i18n";
import { eidDates, EID_SUNRISES, fatwa as fatwaIn, RAMADAN_SUNSETS, ramadanDates, SRC } from "../shared";
import type { Guide } from "../types";

const fatwa = (id: number) => fatwaIn("en", id);
const to = (slug: string) => blogArticlePath(slug, "en");
const DATE = "2027-01-01";

/** Mêmes faits que more/fr.ts et que les guides religieux de app/(fr)/blog. */
export function guides(): Guide[] {
  const d = eidDates("en-GB");
  const r = ramadanDates("en-GB");
  return [
    {
      slug: "date-ramadan",
      title: `Ramadan ${AID_YEAR} in France: start date and Eid al-Fitr`,
      description: `Ramadan ${AID_YEAR} starts on ${r.start()} in France and Eid al-Fitr is on ${r.fitr()}, says the CFCM. Calendar, sunset times and the 27th night.`,
      breadcrumb: `Ramadan ${AID_YEAR}`,
      category: "Dates",
      h1: [`Ramadan ${AID_YEAR} in France:`, `${r.start(0, "short")} to ${r.fitr(-1, "short")}`],
      brief: [
        `**First day of fasting: ${r.start()}**, as announced by the French Council of the Muslim Faith (CFCM).`,
        `**Eid al-Fitr: ${r.fitr()}**, after ${r.length} days of fasting.`,
        "**Your mosque may use another method**: check with them.",
      ],
      sections: [
        {
          id: "calendar",
          h2: `Ramadan ${AID_YEAR} calendar`,
          blocks: [
            {
              table: {
                head: ["Date", "What happens"],
                rows: [
                  [`Evening of ${r.start(-1)}`, "The month begins at sunset, first tarawih prayers"],
                  [r.start(), "First day of fasting"],
                  [`Evening of ${r.start(25)}`, "27th night of Ramadan"],
                  [r.fitr(-1), "Last day of fasting"],
                  [r.fitr(), "Eid al-Fitr, the feast of breaking the fast"],
                ],
              },
            },
            "The Islamic day begins at sunset. This is why the 27th night falls on the evening before the 27th day.",
          ],
        },
        {
          id: "confirmed",
          h2: "Are these dates final?",
          blocks: [
            `The CFCM announced them on 16 December 2026, based on astronomical calculation ([SaphirNews, in French](${SRC.ramadanCfcm})). The Saudi calendar, also calculated in advance, gives the same days ([Umm al-Qura calendar](${SRC.ummAlQura})).`,
            "Other mosques and other countries wait to see the crescent the evening before. A difference of one day is therefore still possible, depending on the opinion you follow.",
          ],
        },
        {
          id: "times",
          h2: "What time do you break your fast?",
          blocks: [
            "You break your fast at sunset (Maghrib). Here is the time on the first and last day, calculated to within a few minutes:",
            { table: { head: ["City", r.start(0, "short"), r.fitr(-1, "short")], rows: RAMADAN_SUNSETS } },
            "The time of dawn (Fajr), when the fast begins, varies with the method used. Follow your mosque's timetable.",
          ],
        },
        {
          id: "zakat",
          h2: "Zakat al-Fitr before the Eid prayer",
          blocks: [
            `This charity at the end of Ramadan is given before the Eid al-Fitr prayer. You can give it a day or two earlier (${fatwa(49014)}). Your mosque announces the amount each year.`,
          ],
        },
        {
          id: "adha",
          h2: "And Eid al-Adha?",
          blocks: [
            `The feast of the sacrifice comes a little over two months later. It is expected on **${d.eidLong}**. See [the Eid al-Adha calendar](${to("date-aid-al-adha")}).`,
          ],
        },
        "booking",
        {
          id: "next",
          h2: "Next Ramadan dates",
          blocks: [
            {
              table: {
                head: ["Year", "Fasting begins", "Eid al-Fitr"],
                rows: [
                  ["2027", "Monday 8 February", "Tuesday 9 March"],
                  ["2028", "Friday 28 January", "Saturday 26 February"],
                  ["2029", "Tuesday 16 January", "Wednesday 14 February"],
                ],
              },
            },
            `The 2028 and 2029 dates are forecasts from the [Umm al-Qura calendar](${SRC.ummAlQura}) and may move by one day.`,
          ],
        },
      ],
      faq: [
        { q: `When does Ramadan ${AID_YEAR} start in France?`, a: `On ${r.start(0, "long")}, according to the CFCM. Tarawih prayers begin the evening before.` },
        { q: `When is Eid al-Fitr ${AID_YEAR}?`, a: `On ${r.fitr(0, "long")}, according to the CFCM. A mosque that waits to see the crescent may celebrate one day later.` },
        { q: "Is Eid al-Fitr a public holiday in France?", a: "No. If you work or your child is at school, ask for leave in advance." },
        { q: "What is the difference between Eid al-Fitr and Eid al-Adha?", a: "Eid al-Fitr marks the end of Ramadan. Eid al-Adha is the feast of the sacrifice: this is when Muslims sacrifice a sheep." },
      ],
      related: ["date-aid-al-adha", "premiers-jours-dhoul-hijja", "jour-arafat", "un-mouton-par-famille"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "premiers-jours-dhoul-hijja",
      title: `First 10 days of Dhul Hijjah ${AID_YEAR}: dates and good deeds`,
      description: `The first ten days of Dhul Hijjah ${AID_YEAR} are expected from ${d.day(-9)} to ${d.eid}. Fasting, takbir, the day of Arafah and the hadiths to know.`,
      breadcrumb: "First ten days of Dhul Hijjah",
      category: "Religious guide",
      h1: ["The first ten days of Dhul Hijjah:", "dates and good deeds"],
      brief: [
        `**From ${d.day(-9)} to ${d.eid}**, to be confirmed.`,
        "**Fasting the first nine days is recommended**, above all the 9th, the day of Arafah.",
        "**The tenth day is Eid**: you do not fast on that day.",
      ],
      sections: [
        {
          id: "dates",
          h2: `The dates in ${AID_YEAR}`,
          blocks: [
            {
              table: {
                head: ["Expected date", "Day"],
                rows: [
                  [`Evening of ${d.day(-10)}`, "The month begins, at sunset"],
                  [d.day(-9), "1 Dhul Hijjah"],
                  [d.day(-2), "8 Dhul Hijjah, the rites of Hajj begin"],
                  [d.arafah, "9 Dhul Hijjah, day of Arafah"],
                  [d.eid, "10 Dhul Hijjah, Eid al-Adha"],
                ],
              },
            },
            "The start of the month is announced about ten days before Eid. If it moves by one day, all these dates move too.",
          ],
        },
        {
          id: "merit",
          h2: "Why these days matter",
          blocks: [
            { quote: "The Prophet ﷺ taught that there are no days on which good deeds are more beloved to Allah than these ten days.", source: "Bukhari (no. 969), from Ibn Abbas" },
            `Are they better than the end of Ramadan? A common answer is that these ten days are the best days, and the last ten nights of Ramadan are the best nights, because they contain the Night of Decree (${fatwa(49042)}).`,
          ],
        },
        {
          id: "fasting",
          h2: "Should you fast all nine days?",
          blocks: [
            `It is recommended, not obligatory (${fatwa(41633)}). If you can only fast one day, choose [the day of Arafah](${to("jour-arafat")}).`,
            `You may read that each day of fasting is worth a year of fasting. Hadith specialists consider that hadith weak (${fatwa(145046)}).`,
          ],
        },
        {
          id: "deeds",
          h2: "What to do during these ten days",
          blocks: [
            {
              ul: [
                "**Takbir**, at any time: Allahu akbar, Allahu akbar, la ilaha illa Allah, Allahu akbar, Allahu akbar, wa lillahi-l-hamd. Other wordings exist.",
                "**Good deeds**: prayer, reading the Qur'an, charity, du'a, keeping in touch with family.",
                "**Repentance**, to begin these days well.",
                `**Hair and nails**: if you are offering a sacrifice, read [what changes for you](${to("cheveux-ongles-aid")}).`,
              ],
            },
            `From dawn on the day of Arafah, takbir is also said after each obligatory prayer, until sunset on the 13th (${fatwa(36627)}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: `When does Dhul Hijjah begin in ${AID_YEAR}?`, a: `On ${d.day(-9)}, to be confirmed. The month begins the evening before, at sunset.` },
        { q: "Can I fast only some of the days?", a: "Yes. This fast is recommended, not obligatory: fast the days you can." },
        { q: "Why ten days if only nine are fasted?", a: "Because the tenth day is Eid al-Adha. It is one of the ten days, but fasting on it is forbidden." },
        { q: "What if I cannot fast?", a: "Takbir, du'a, the Qur'an and charity are still open to you if you are ill, travelling, on your period or breastfeeding." },
      ],
      related: ["jour-arafat", "cheveux-ongles-aid", "date-aid-al-adha", "jours-sacrifice-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "jours-sacrifice-aid",
      title: `Days of sacrifice, Eid ${AID_YEAR}: when is the last day?`,
      description: `The sacrifice begins after the Eid prayer on ${d.eid} and ends on ${d.day(2)} or ${d.day(3)}, depending on the school. Days of tashriq explained.`,
      breadcrumb: "Days of sacrifice",
      category: "Religious guide",
      h1: ["Until which day", "can you sacrifice for Eid?"],
      brief: [
        `**Start: ${d.eid}**, after the Eid prayer. Date to be confirmed.`,
        `**End for most scholars: ${d.day(2)}** (12 Dhul Hijjah), at sunset.`,
        `**End for the Shafi'i school and other scholars: ${d.day(3)}** (13 Dhul Hijjah), at sunset.`,
      ],
      sections: [
        {
          id: "schools",
          h2: "The last day in each school",
          blocks: [
            {
              table: {
                head: ["School", "Last day", "Expected date"],
                rows: [
                  ["Hanafi", "12 Dhul Hijjah", d.day(2)],
                  ["Maliki", "12 Dhul Hijjah", d.day(2)],
                  ["Hanbali", "12 Dhul Hijjah. Ibn Taymiyyah and others: the 13th", `${d.day(2)} or ${d.day(3)}`],
                  ["Shafi'i", "13 Dhul Hijjah", d.day(3)],
                ],
              },
            },
            `The 13th is also the view of Ibn Uthaymin and of the Saudi Permanent Committee (${fatwa(36651)}). Egypt's Dar al-Ifta holds it too, but advises sacrificing before sunset on the 12th, to stay clear of the disagreement ([Dar al-Ifta, in French](${S.dateLimite.url})).`,
          ],
        },
        {
          id: "start",
          h2: "Why wait for the prayer?",
          blocks: [
            "An animal slaughtered before the Eid prayer does not count as the sacrifice. The Prophet ﷺ told those who had done so to do it again (Bukhari and Muslim).",
            `It is best to sacrifice early: the first day is better than the second, and so on. Sacrificing at night is allowed according to Ibn Uthaymin, though he prefers daytime (${fatwa(36651)}).`,
          ],
        },
        {
          id: "tashriq",
          h2: "What are the days of tashriq?",
          blocks: [
            `They are the three days after Eid: 11, 12 and 13 Dhul Hijjah, from ${d.day(1)} to ${d.day(3)}.`,
            {
              ul: [
                "**No fasting.** The Prophet ﷺ described them as days of eating, drinking and remembering Allah (Muslim, no. 1141). Only some pilgrims are an exception.",
                "**Takbir is repeated**, especially after the obligatory prayers, until sunset on the 13th.",
              ],
            },
            `Sources: ${fatwa(42106)} and ${fatwa(36627)}.`,
          ],
        },
        {
          id: "delegate",
          h2: "What if someone sacrifices for you?",
          blocks: [
            "Ask on which days the sacrifices take place, and after which prayer. If you follow the view that stops on the 12th, say so before you pay. With Qurbaniya, [contact us](/en#faq) before you order.",
            `If the country of the sacrifice does not celebrate Eid on the same day as you, read [what scholars say](${to("sacrifice-aid-etranger")}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Can I sacrifice on the second or third day of Eid?", a: "Yes. All schools accept 10, 11 and 12 Dhul Hijjah. Scholars differ on the 13th." },
        { q: "Can I sacrifice before the Eid prayer?", a: "No. You must wait until the prayer is over, otherwise the sacrifice has to be done again." },
        { q: "What if the animal was not sacrificed in time?", a: "After 13 Dhul Hijjah, it is in principle no longer an Eid sacrifice. Some scholars make an exception when something prevented it without negligence. Ask your imam." },
        { q: "Can I fast on the days of tashriq?", a: "No, except for some pilgrims who have no animal to sacrifice." },
      ],
      related: ["date-aid-al-adha", "priere-aid-al-adha", "sacrifice-aid-etranger", "age-mouton-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "priere-aid-al-adha",
      title: `Eid al-Adha prayer ${AID_YEAR} in France: time and steps`,
      description: `The Eid al-Adha ${AID_YEAR} prayer is expected on the morning of ${d.eid}. Time by city, number of takbirs, sermon and what to do beforehand.`,
      breadcrumb: "Eid prayer",
      category: "Religious guide",
      h1: [`Eid al-Adha prayer ${AID_YEAR}:`, "time and how it is done"],
      brief: [
        `**When?** On the morning of ${d.eid}, to be confirmed, after sunrise and before midday.`,
        "**How?** Two rak'ahs with extra takbirs, then a sermon.",
        "**Only then** comes the sacrifice.",
      ],
      sections: [
        {
          id: "time",
          h2: "What time is the prayer?",
          blocks: [
            "There is no national time. Each mosque sets its own, and some hold several prayers. It cannot begin before sunrise, which that day is at about:",
            { table: { head: ["City", "Sunrise"], rows: EID_SUNRISES } },
            "This is not the time of the prayer, which takes place a little later. Your mosque announces it a few days before.",
          ],
        },
        {
          id: "steps",
          h2: "How is it done?",
          blocks: [
            {
              ul: [
                "**First rak'ah**: the opening takbir, extra takbirs, then al-Fatihah and a surah.",
                "**Second rak'ah**: extra takbirs again, al-Fatihah and a surah.",
                "**After the prayer**: the imam's sermon.",
              ],
            },
            "The number of extra takbirs depends on the school:",
            {
              table: {
                head: ["School", "1st rak'ah", "2nd rak'ah"],
                rows: [
                  ["Maliki and Hanbali", "6", "5"],
                  ["Shafi'i", "7", "5"],
                  ["Hanafi", "3", "3, after the recitation"],
                ],
              },
            },
            `These numbers leave out the opening takbir and the one for standing up (${fatwa(224032)}). Simply follow your imam, even if he does it differently from you.`,
          ],
        },
        {
          id: "status",
          h2: "Is it obligatory?",
          blocks: [
            `Opinions differ (${fatwa(48983)}):`,
            {
              ul: [
                "**Malikis and Shafi'is**: it is strongly recommended.",
                "**Hanbalis**: it is a communal duty. If enough people pray it, the others are excused.",
                "**Hanafis**: it is a duty for each man concerned.",
              ],
            },
            "Women are invited too. The Prophet ﷺ asked for them to come out on that day, including those on their period, who attend without praying (Bukhari, no. 324, and Muslim, no. 890).",
          ],
        },
        {
          id: "before",
          h2: "Before you leave for the mosque",
          blocks: [
            {
              ul: [
                "Take a full ritual bath (ghusl).",
                "Repeat the takbir on the way.",
                "Eat after the prayer, not before. If you sacrifice yourself, the custom is to begin with meat from your sacrifice.",
              ],
            },
            `On Eid al-Fitr it is the opposite: you eat a few dates before you leave (${fatwa(36442)}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "What time is the Eid al-Adha prayer?", a: "In the morning, after sunrise and before midday. Each mosque sets its own time, so ask yours." },
        { q: "How many rak'ahs is the Eid prayer?", a: "Two, with extra takbirs. Their number varies between schools." },
        { q: "Can women attend?", a: "Yes. The Prophet ﷺ encouraged it. Women on their period attend without praying." },
        { q: "Can I sacrifice before the prayer?", a: "No. The sacrifice is done after the prayer." },
      ],
      related: ["date-aid-al-adha", "jours-sacrifice-aid", "jour-arafat", "premiers-jours-dhoul-hijja"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "sacrifice-aid-etranger",
      title: "Qurbani abroad: can you sacrifice in another country?",
      description: "Having your Eid sacrifice done in another country: what the four schools say, the opposing views, which date to follow and giving all the meat away.",
      breadcrumb: "Qurbani abroad",
      category: "Religious guide",
      h1: ["Having your Eid sacrifice done abroad:", "is it allowed?"],
      brief: [
        "**Delegating is allowed.** You can ask a person or an organisation to sacrifice for you.",
        "**Doing it in another country is debated.** Many scholars prefer the sacrifice to be done where you live. Others accept it elsewhere when the need there is greater.",
        "**Giving all the meat away is allowed** according to most scholars.",
      ],
      sections: [
        {
          id: "delegate",
          h2: "Can you entrust your sacrifice to someone else?",
          blocks: [
            `Yes. The Prophet ﷺ slaughtered sixty-three animals with his own hand, then let Ali slaughter the rest (Muslim, no. 1218). It is still better to sacrifice yourself, or at least to be present (${fatwa(175475)}).`,
            `You can also appoint an organisation. Egypt's Dar al-Ifta confirmed this for a charity that sacrifices and gives out the meat on behalf of donors ([Dar al-Ifta, in French](${S.mandatOrganisme.url})).`,
          ],
        },
        {
          id: "schools",
          h2: "What the four schools say about another country",
          blocks: [
            `Jurists have discussed moving a sacrifice away from where you live. Here are their positions, as summed up by the Syrian scholar Wahbah al-Zuhayli (${fatwa(175475)}):`,
            {
              table: {
                head: ["School", "Position"],
                rows: [
                  ["Hanafi", "Valid but disliked, except for your relatives or for people in greater need."],
                  ["Maliki", "Not allowed beyond about 85 km, except for people in greater need. Most of it is then sent to them, and the rest given out locally."],
                  ["Shafi'i and Hanbali", "Not allowed beyond that distance, but the sacrifice is still valid if it was done."],
                ],
              },
            },
            "Al-Zuhayli adds that some contemporary scholars allow it for Muslims who are most in need. The Saudi sheikh Ibn Jibrin gave a relief organisation an opinion along these lines.",
          ],
        },
        {
          id: "against",
          h2: "Why some scholars advise against it",
          blocks: [
            `Sheikh Ibn Uthaymin considered it a mistake to send money to have the sacrifice done elsewhere (${fatwa(143611)}). His reasons are worth knowing:`,
            {
              ul: [
                "The sacrifice is a rite to keep alive where you live.",
                "You do not do it yourself and you are not present.",
                "You do not eat from it, and you do not share it with your neighbours.",
                "You do not know whether the animal was sacrificed at the right time and in the right way.",
              ],
            },
            `If you share this view, book a sheep in France instead, in an approved abattoir: [see prices and what to ask](${to("prix-mouton-aid")}).`,
          ],
        },
        {
          id: "date",
          h2: "Which day counts if the two countries have different dates?",
          blocks: [
            `The sacrifice is done after the Eid prayer. If there is only a time difference, Egypt's Dar al-Ifta goes by the place of the sacrifice ([Dar al-Ifta, in French](${S.mandatOrganisme.url})).`,
            `If Eid does not fall on the same day in both countries, opinions differ. For some, only the country where the animal is sacrificed counts. For others, the day must be valid in both countries ([Askimam 83375](${S.datesDifferentes.url})).`,
            `As for the last day, most scholars stop on 12 Dhul Hijjah. Others, including the Shafi'i school, go up to the 13th. See [the last day in each school](${to("jours-sacrifice-aid")}).`,
          ],
        },
        {
          id: "meat",
          h2: "Can you give all the meat away?",
          blocks: [
            `Yes, according to most scholars. Eating from your sacrifice is not obligatory: you can give it all in charity ([Dar al-Ifta, in French](${S.toutDonner.url})). Other scholars hold that you must eat some of it (${fatwa(143611)}).`,
          ],
        },
        {
          id: "questions",
          h2: "Questions to ask before you delegate",
          blocks: [
            {
              ul: [
                "In which country and on which dates does the sacrifice take place?",
                `Is a whole sheep assigned to my name? Some scholars require each animal to be linked to a specific person (${fatwa(436389)}).`,
                "Who does the sacrifice, and after which prayer?",
                "What proof will I receive?",
                "Who receives the meat?",
                "What happens if the sacrifice could not be done?",
              ],
            },
            `With Qurbaniya, the sacrifice takes place in Madagascar, in the name you give, and all the meat is given to families in need there. You receive a video with your name. The price is €${PRICE_AMOUNT}. [See the steps](${to("sacrifice-aid-en-ligne-comment-ca-marche")}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Can I have my Eid sacrifice done in another country?", a: "Opinions differ. Some scholars accept it, especially to help Muslims in greater need. Others ask you to sacrifice where you live. If in doubt, ask your imam." },
        { q: "Which date counts: France or the country of the sacrifice?", a: "Opinions differ. Some scholars go by the date of the country where the animal is sacrificed. Others require a day that is valid in both countries." },
        { q: "Do I have to eat some of my sacrifice?", a: "It is not obligatory according to most scholars. Others hold that you must eat some of it." },
        { q: "May I miss the sacrifice itself?", a: "Yes. Being present is recommended, not obligatory." },
      ],
      related: ["sacrifice-aid-en-ligne-comment-ca-marche", "jours-sacrifice-aid", "un-mouton-par-famille", "don-association-sacrifice-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "un-mouton-par-famille",
      title: "Is one sheep enough for the whole family at Eid?",
      description: "One sheep for the family or one each? What the schools say, who counts as the household, and the cases of couples, parents and adult children.",
      breadcrumb: "One sheep per family",
      category: "Religious guide",
      h1: ["Is one sheep enough", "for the whole family at Eid?"],
      brief: [
        "**Yes, according to most scholars**: one sheep is enough for the person who sacrifices and their household.",
        "**The Hanafi school is an exception**: the duty is personal, for each adult who meets the conditions.",
        "**An adult child living in their own home** offers their own sacrifice.",
      ],
      sections: [
        {
          id: "evidence",
          h2: "Where does this view come from?",
          blocks: [
            "The companion Abu Ayyub was asked how sacrifices were done in the time of the Prophet ﷺ. He answered that a man would sacrifice one sheep for himself and his family, and that they ate from it and gave some away (Tirmidhi, no. 1505).",
            `Most scholars rely on this account. Hanafis are an exception (${fatwa(160395)}): for them, each adult who meets the conditions, including means, owes their own sacrifice.`,
          ],
        },
        {
          id: "household",
          h2: "Who belongs to the household?",
          blocks: [
            `Opinions differ. The Maliki school sets three conditions for including a relative in your sacrifice (${fatwa(160395)}):`,
            { ul: ["they are family;", "they live under the same roof;", "the person who sacrifices supports them."] },
            `A wife is included too (${fatwa(96741)}). Other scholars, notably Shafi'is, use a wider definition: everyone who lives together, or everyone supported by the same person.`,
          ],
        },
        {
          id: "cases",
          h2: "Common situations",
          blocks: [
            "This table follows the majority view, and the Maliki definition of the household where opinions differ.",
            {
              table: {
                head: ["Situation", "How many sheep?"],
                rows: [
                  ["Couple, with or without dependent children", "One"],
                  ["Elderly parent who lives with you and whom you support", "Yours is enough"],
                  ["Adult child with their own home", "One for them, if they can afford it"],
                  ["Two brothers, each with their own household", "One per household"],
                  ["Several families under one roof", "Opinions differ: ask your imam"],
                ],
              },
            },
            "If you follow the Hanafi school, count one sheep for each adult who meets the conditions. Your imam can help you check them.",
          ],
        },
        {
          id: "sharing",
          h2: "Can you share the cost of a sheep?",
          blocks: [
            `One sheep counts for one person only, who can include their family in the reward. Two people therefore cannot each buy half of it to make two sacrifices. However, a wife can give her husband money to buy it, or the other way round (${fatwa(296398)}).`,
          ],
        },
        {
          id: "order",
          h2: "Which name should you give when you order?",
          blocks: [
            "If one sheep covers your household, give the name of the person offering the sacrifice. Including the family is up to them: the intention is formed in the heart.",
            `With Qurbaniya you can order 1 to ${MAX_QUANTITY_PER_ORDER} sheep, each in one name. Do not take more sheep than you need: if in doubt, ask your imam first.`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "How many sheep does a couple need?", a: "Just one, according to most scholars. In the Hanafi school, each spouse who meets the conditions, including means, offers their own." },
        { q: "Can two people buy a sheep together and split the price?", a: "No, not to make two sacrifices out of it. But one can help the other pay for theirs." },
        { q: "Does a large family need several sheep?", a: "No, according to most scholars: the number of people in the household makes no difference." },
      ],
      related: ["sacrifice-aid-defunt", "sacrifice-aid-etranger", "age-mouton-aid", "prix-mouton-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "sacrifice-aid-defunt",
      title: "Qurbani for a deceased parent or a loved one",
      description: "Can you sacrifice for a father or mother who has died, or for a living relative? Three cases to tell apart, what the schools say and which name to give.",
      breadcrumb: "For the deceased or a loved one",
      category: "Religious guide",
      h1: ["An Eid sacrifice", "for the deceased or a loved one"],
      brief: [
        "**Including your deceased relatives in your own sacrifice** is allowed: this is the simplest case.",
        "**If they asked for it in their will**, their wish must be respected, unless that is impossible.",
        "**A sheep for a deceased person alone**, without a will, is debated: many scholars allow it, others do not.",
      ],
      sections: [
        {
          id: "three-cases",
          h2: "For the deceased: three cases to tell apart",
          blocks: [
            `Sheikh Ibn Uthaymin describes three situations (${fatwa(36596)}):`,
            {
              ul: [
                "**You sacrifice for yourself and your family, living and dead.** This is allowed.",
                "**The deceased asked for a sacrifice in their will.** Their wish must be respected, unless that is impossible.",
                "**You offer a sheep for them alone, on your own initiative.** He considers it allowed, but not the practice of the Prophet ﷺ, who did not set aside a sacrifice for a relative who had died.",
              ],
            },
          ],
        },
        {
          id: "schools",
          h2: "What the schools say about a sacrifice for the deceased alone",
          blocks: [
            `Without a will, Jordan's Dar al-Ifta allows it, citing Hanafi, Hanbali and Maliki scholars and some Shafi'is ([Dar al-Ifta of Jordan](${S.defuntJordanie.url})). Allowing it does not mean that all of them recommend it. This view relies on words of the Prophet ﷺ: when sacrificing a ram, he asked Allah to accept it from him, from his family and from his community. Some members of his community had already died.`,
            "Other scholars, notably Shafi'is, do not accept it without a will. Ask your imam which view to follow.",
          ],
        },
        {
          id: "priority",
          h2: "Where to start?",
          blocks: [
            `If there is no will and you can only afford one sheep, sacrifice for yourself and your household, and include your deceased relatives in your intention. This is Ibn Uthaymin's advice: that sacrifice already benefits the living and the dead of the family (${fatwa(36596)}).`,
          ],
        },
        {
          id: "living",
          h2: "For a living relative or friend",
          blocks: [
            "Would you like to offer a sacrifice to your parents or a friend? Ask for their agreement first. The sacrifice is an act of worship: they must intend it and ask you to do it.",
            `Also check that they are not already covered by their household's sheep: [one sheep is often enough for the whole family](${to("un-mouton-par-famille")}).`,
          ],
        },
        {
          id: "name",
          h2: "Which name should you give when you order?",
          blocks: [
            {
              ul: [
                "**For you and your family, including the deceased**: your name.",
                "**For a deceased person alone**: their name.",
                "**For a living relative or friend**: theirs, with their agreement.",
              ],
            },
            "With Qurbaniya, the name you give is the one said at the time of the sacrifice. You receive the video by email.",
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Can I sacrifice for my father or mother who has died?", a: "Yes, according to many scholars, but not all agree. You can also simply include them in your own sacrifice." },
        { q: "Do I need an extra sheep for a deceased person?", a: "Not necessarily. When you sacrifice for yourself and your family, you can intend to include relatives who have died. A will is a separate case." },
        { q: "Can I offer a sacrifice to a living relative?", a: "Yes, if you agree it with them. They ask you to have the sacrifice done in their name." },
        { q: "Which name do I give when ordering?", a: "The name of the person the sacrifice is for, even if you are the one paying." },
      ],
      related: ["un-mouton-par-famille", "sacrifice-aid-etranger", "cheveux-ongles-aid", "sacrifice-aid-en-ligne-comment-ca-marche"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "cheveux-ongles-aid",
      title: `Cutting hair and nails before Eid ${AID_YEAR}: what to do`,
      description: `From when to stop cutting your hair and nails before Eid ${AID_YEAR}, who is concerned, what if you forget, and what if someone sacrifices for you.`,
      breadcrumb: "Hair and nails",
      category: "Religious guide",
      h1: ["Hair and nails before Eid:", "what should you do?"],
      brief: [
        "**Who?** The person offering the sacrifice. According to several scholars, their family is not concerned.",
        `**When?** From the start of Dhul Hijjah, expected on ${d.day(-9)}, until the sacrifice.`,
        "**And if you forget?** Your sacrifice is still valid.",
      ],
      sections: [
        {
          id: "hadith",
          h2: "What the hadith says",
          blocks: [
            { quote: "The Prophet ﷺ said that, once the crescent of Dhul Hijjah is seen, anyone who wants to offer a sacrifice should refrain from cutting their hair and nails.", source: "Muslim (no. 1977), from Umm Salamah" },
          ],
        },
        {
          id: "schools",
          h2: "Obligation or recommendation?",
          blocks: [
            `The schools do not give it the same weight ([AlMaghrib Institute](${S.cheveuxEcoles.url})):`,
            {
              table: {
                head: ["School", "Cutting your hair or nails"],
                rows: [
                  ["Hanbali", "Forbidden"],
                  ["Maliki and Shafi'i", "Discouraged, but not a sin"],
                  ["Hanafi", "Allowed for Abu Hanifah. Later Hanafis recommended refraining."],
                ],
              },
            },
            "Those who see no obligation rely on an account from Aishah: the Prophet ﷺ had sent an offering to be sacrificed in Makkah, and did not forbid himself anything because of it.",
          ],
        },
        {
          id: "dates",
          h2: `From which date in ${AID_YEAR}?`,
          blocks: [
            `1 Dhul Hijjah is expected on ${d.day(-9)}. The Islamic day begins at sunset, so the period starts the evening before. This date will be confirmed about ten days before the feast, like [the date of Eid](${to("date-aid-al-adha")}).`,
            "If you plan to cut your hair or nails, do it before then.",
          ],
        },
        {
          id: "delegate",
          h2: "What if someone sacrifices for you?",
          blocks: [
            `If the sacrifice is in your name, this still concerns you, even if someone else holds the knife. The person who slaughters on your behalf is not concerned (${fatwa(36567)}).`,
            "The period ends when the animal is sacrificed, not when the video arrives. As you are not there, the safest choice is to wait for confirmation. With Qurbaniya, the video with your name gives you that.",
          ],
        },
        {
          id: "exceptions",
          h2: "Forgetting, a broken nail, necessity",
          blocks: [
            {
              ul: [
                "**You forgot or did not know**: no sin.",
                "**A broken nail that hurts, a wound to treat**: you can cut what is needed.",
                "**Hair that falls out by itself**: no consequence.",
              ],
            },
            `In every case, the sacrifice is still valid (${fatwa(36567)}). For the family, the arguments are set out here (${fatwa(33743)}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Until when should I avoid cutting my hair and nails?", a: "Until your sacrifice has been done. What counts is the time of the sacrifice, not the time of the Eid prayer." },
        { q: "I cut my nails by mistake. Is my sacrifice valid?", a: "Yes. Nothing is owed in return, and there is no sin in forgetting." },
        { q: "Are my wife and children concerned?", a: "No, according to the scholars Ibn Baz and Ibn Uthaymin: only the person offering the sacrifice is. Another view exists." },
        { q: "What if I decide to sacrifice after the month has begun?", a: "You start from the moment you decide. What you did before does not count." },
      ],
      related: ["premiers-jours-dhoul-hijja", "date-aid-al-adha", "sacrifice-aid-etranger", "jour-arafat"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "age-mouton-aid",
      title: "How old must a qurbani sheep be: 6 months or 1 year?",
      description: "Minimum age of the Eid sheep in the four schools, the defects that make the sacrifice invalid and the questions to ask the seller before you pay.",
      breadcrumb: "Age and conditions of the sheep",
      category: "Practical guide",
      h1: ["How old must", "the Eid sheep be?"],
      brief: [
        "**Six full months** for the Hanbali school, and for the Hanafi school if the animal looks a year old.",
        "**One full year** for the Maliki and Shafi'i schools.",
        "**Four defects rule it out**: clearly one-eyed, ill, lame or very thin.",
      ],
      sections: [
        {
          id: "age",
          h2: "The minimum age in each school",
          blocks: [
            {
              table: {
                head: ["School", "Sheep", "Goat"],
                rows: [
                  ["Hanafi", "6 months, if it looks a year old", "1 year"],
                  ["Maliki", "1 year", "1 year"],
                  ["Shafi'i", "1 year", "2 years"],
                  ["Hanbali", "6 months", "1 year"],
                ],
              },
            },
            `These are completed ages (${fatwa(41899)}). An older animal also meets this condition. For Hanafis, a six-month-old sheep must be big enough to look, from a distance, like a one-year-old ([Answers to Fatawa 118713](${S.ageHanafite.url})).`,
            "Why the difference for sheep? A hadith asks for an adult animal and, if that is difficult, accepts a younger sheep (Muslim, no. 1963). For that sheep it uses an Arabic word, \"jadha'ah\", which the schools do not take to mean the same age.",
          ],
        },
        {
          id: "defects",
          h2: "The four defects that rule an animal out",
          blocks: [
            `The Prophet ﷺ named four, in a hadith reported by al-Bara ibn Azib (${fatwa(36755)}):`,
            {
              ul: [
                "it is clearly one-eyed;",
                "it is clearly ill, so that its health or its meat suffers;",
                "it limps so badly that it cannot keep up with the others;",
                "it is so thin that it has no marrow left in its bones.",
              ],
            },
            "A more serious defect counts too: a blind animal or one with a missing leg is not suitable.",
          ],
        },
        {
          id: "other",
          h2: "The other conditions",
          blocks: [
            {
              ul: [
                "**The species**: sheep, goat, cattle or camel.",
                "**Ownership**: the animal is yours, or its owner allows you to sacrifice it. You can ask someone to buy it for you. It must not be held as security for a debt.",
                `**The time**: after the Eid prayer, never before. See [the days of sacrifice](${to("jours-sacrifice-aid")}).`,
              ],
            },
          ],
        },
        {
          id: "ask",
          h2: "What to ask before you pay",
          blocks: [
            {
              ul: [
                "What is the animal's exact age, and how do you know?",
                "Who checks its health, and when?",
                "What do you do if it falls ill or is injured before Eid?",
              ],
            },
            "These questions apply to a farm, a butcher or a delegated sacrifice service, ours included.",
            "At Qurbaniya, the sheep are one year old or more. They therefore meet the age condition of all four schools. For any other question, [contact us](/en#faq) before you order.",
          ],
        },
        {
          id: "madagascar",
          h2: "Why some sheep look like goats",
          blocks: [
            "In hot countries, many sheep have short hair and no wool. This is the case in Madagascar, where our sacrifices take place. They are sheep: wool is not one of the conditions.",
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Is a six-month-old lamb valid for Eid?", a: "Yes for the Hanbali school. The Hanafi school accepts it if it is big enough to look a year old. The Maliki and Shafi'i schools ask for a full year." },
        { q: "Can I sacrifice a goat?", a: "Yes. It must be a full year old, or two years old in the Shafi'i school." },
        { q: "Is a ewe accepted?", a: "Yes. The conditions concern species, age and health." },
        { q: "What if the animal is too young?", a: "The sacrifice is not valid. Scholars agree that there is a minimum age, but not on the exact age of the sheep." },
      ],
      related: ["prix-mouton-aid", "sacrifice-aid-en-ligne-comment-ca-marche", "sacrifice-aid-etranger", "jours-sacrifice-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "don-association-sacrifice-aid",
      title: "Eid: charity donation or qurbani done for you?",
      description: "Charity or company, donation or order, tax relief, video: what changes for your Eid sacrifice, and the questions to ask before you pay.",
      breadcrumb: "Donation or qurbani",
      category: "Practical guide",
      h1: ["For Eid, give to charity", "or have your qurbani done for you?"],
      brief: [
        "**Giving money and offering a sacrifice are two different acts.** One does not replace the other.",
        "**A charity or a company can sacrifice on your behalf.** What matters is what it commits to do.",
        "**Tax relief depends on your country.** In France, a donation to an eligible organisation can reduce your tax. An order placed with a company does not.",
      ],
      sections: [
        {
          id: "difference",
          h2: "Donation or sacrifice: what is the difference?",
          blocks: [
            "With a **donation**, you support a cause. The organisation decides how the money is used, in line with what it announced.",
            `With a **delegated sacrifice**, you ask someone to sacrifice an animal for you during the days of Eid. Egypt's Dar al-Ifta confirms that an organisation can be appointed to do this ([Dar al-Ifta, in French](${S.mandatOrganisme.url})).`,
          ],
        },
        {
          id: "money",
          h2: "Can you give the money instead of sacrificing?",
          blocks: [
            `According to Ibn Uthaymin, sacrificing is better than giving the price of the animal in charity, because that is what the Prophet ﷺ did (${fatwa(36645)}).`,
            `According to a Hanafi answer, giving money does not replace the sacrifice. If you have missed the days of Eid, it allows you to give the amount to the poor ([Mathabah](${S.donHanafite.url})).`,
            "Nothing stops you from doing both. If money is tight, ask your imam.",
          ],
        },
        {
          id: "tax",
          h2: "Can you get tax relief?",
          blocks: [
            `It depends on your country. **In France**, a donation can reduce your tax if it goes to an eligible organisation: non-profit, run without private interest and not limited to a small circle. You must not receive anything in return, apart from items of small value ([Service-Public.fr, in French](${S.donImpot.url})).`,
            {
              ul: [
                "**66%** of the donation, up to 20% of taxable income, in general.",
                "**75%** on up to €2,000 of donations to organisations helping people in hardship, then 66% above that.",
              ],
            },
            "Not every charity qualifies. Ask yours whether it issues a tax receipt for this particular operation. An invoice or a proof of payment is not a tax receipt.",
          ],
        },
        {
          id: "questions",
          h2: "What should you ask before paying?",
          blocks: [
            "Ask a charity and a company the same questions:",
            {
              table: {
                head: ["Topic", "Question to ask"],
                rows: [
                  ["Mandate", "Is the sacrifice done in my name? If funds are pooled, how can I be sure?"],
                  ["Animal", "Which species, and how old? A whole animal or a share?"],
                  ["Dates", "Is it done during the days of Eid, and in which country?"],
                  ["Meat", "Who receives it?"],
                  ["Proof", "Will I get a video or a photo, and with my name?"],
                  ["Price", "What is included? Are there extra fees?"],
                  ["Cancellation", "Can I get a refund, and until when?"],
                ],
              },
            },
            "Ask for a written answer on the points that matter to you.",
          ],
        },
        "booking",
        {
          id: "qurbaniya",
          h2: "What about Qurbaniya?",
          blocks: [
            `Qurbaniya is a **company**, not a charity. You pay for a service: a sheep is sacrificed in your name in Madagascar, all the meat is given to families there, and you receive the video with your name by email. The price is €${PRICE_AMOUNT} per sheep, all included.`,
            "**Your payment is not a donation, so it does not give you a tax receipt.** If tax relief matters to you, ask a charity whether it issues a tax receipt for this donation.",
            `See [what the schools say about sacrificing abroad](${to("sacrifice-aid-etranger")}).`,
          ],
        },
      ],
      faq: [
        { q: "Is the Eid sacrifice tax deductible?", a: "Not the sacrifice itself. In France, a donation to an eligible organisation can reduce your tax, provided you receive nothing in return except items of small value. Elsewhere, the rules differ. Ask the charity whether it issues a tax receipt." },
        { q: "Can a charity sacrifice in my name?", a: "Yes, if it offers this. If funds are pooled, ask how it links a sacrifice to your name." },
        { q: "What is the difference between a proof of payment and a tax receipt?", a: "A proof of payment shows that you paid. A tax receipt is issued by an eligible organisation and supports a claim for tax relief." },
        { q: "Is Qurbaniya a charity?", a: "No, it is a French company. You buy a service, and your payment does not give you a tax receipt." },
      ],
      related: ["sacrifice-aid-etranger", "sacrifice-aid-en-ligne-comment-ca-marche", "prix-mouton-aid", "sacrifice-aid-defunt"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
  ];
}
