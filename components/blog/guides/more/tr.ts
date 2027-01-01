import { AID_YEAR, MAX_QUANTITY_PER_ORDER, PRICE_AMOUNT } from "@/lib/constants";
import { FIQH_SOURCES as S } from "@/lib/fiqh-sources";
import { blogArticlePath } from "@/lib/i18n";
import { eidDates, EID_SUNRISES, fatwa as fatwaIn, RAMADAN_SUNSETS, ramadanDates, SRC } from "../shared";
import type { Guide } from "../types";

const fatwa = (id: number) => fatwaIn("tr", id);
const to = (slug: string) => blogArticlePath(slug, "tr");
const DATE = "2027-01-01";

/** Mêmes faits que more/fr.ts et que les guides religieux de app/(fr)/blog. */
export function guides(): Guide[] {
  const d = eidDates("tr-TR");
  const r = ramadanDates("tr-TR");
  return [
    {
      slug: "date-ramadan",
      title: `Ramazan ${AID_YEAR} ne zaman? Fransa'da oruç ve bayram`,
      description: `Ramazan ${AID_YEAR} Fransa'da ${r.start()} günü başlıyor, Ramazan Bayramı ${r.fitr()} günü. Takvim, iftar saatleri ve 27. gece.`,
      breadcrumb: `Ramazan ${AID_YEAR}`,
      category: "Tarihler",
      h1: [`Fransa'da Ramazan ${AID_YEAR}:`, `${r.start(0, "short")} – ${r.fitr(-1, "short")}`],
      brief: [
        `**Orucun ilk günü: ${r.start()}.** Tarihi Fransa İslam Konseyi (CFCM) duyurdu.`,
        `**Ramazan Bayramı: ${r.fitr()}.** Ondan önce ${r.length} gün oruç tutulur.`,
        "**Caminiz başka bir yöntem izliyor olabilir**: oraya da sorun.",
      ],
      sections: [
        {
          id: "takvim",
          h2: `Ramazan ${AID_YEAR} takvimi`,
          blocks: [
            {
              table: {
                head: ["Tarih", "Ne oluyor?"],
                rows: [
                  [`${r.start(-1)} akşamı`, "Ay gün batımında başlar, ilk teravih kılınır"],
                  [r.start(), "Orucun ilk günü"],
                  [`${r.start(25)} akşamı`, "Ramazan'ın 27. gecesi"],
                  [r.fitr(-1), "Orucun son günü"],
                  [r.fitr(), "Ramazan Bayramı"],
                ],
              },
            },
            "Hicrî takvimde gün, güneşin batmasıyla başlar. Bu yüzden 27. gece, 27. günden önceki akşama denk gelir.",
          ],
        },
        {
          id: "kesin",
          h2: "Bu tarihler kesin mi?",
          blocks: [
            `Fransa İslam Konseyi (CFCM) bu tarihleri 16 Aralık 2026'da, astronomik hesaba dayanarak duyurdu ([SaphirNews, Fransızca](${SRC.ramadanCfcm})). Yine önceden hesaplanan Suudi takvimi de aynı günleri veriyor ([Ümmü'l-Kura takvimi](${SRC.ummAlQura})).`,
            "Bazı camiler ve ülkeler ise bir önceki akşam hilalin görülmesini bekler. Uyduğunuz görüşe göre bir günlük fark olabilir.",
          ],
        },
        {
          id: "iftar",
          h2: "İftar saat kaçta?",
          blocks: [
            "Oruç gün batımında (akşam vaktinde) açılır. İlk ve son günün saatleri, birkaç dakikalık farkla:",
            { table: { head: ["Şehir", r.start(0, "short"), r.fitr(-1, "short")], rows: RAMADAN_SUNSETS } },
            "Orucun başladığı imsak vakti, hesaplama yöntemine göre değişir. Caminizin takvimine uyun.",
          ],
        },
        {
          id: "fitre",
          h2: "Fitre bayram namazından önce verilir",
          blocks: [
            `Fitre (fıtır sadakası), Ramazan'ın sonunda, bayram namazından önce verilir. Bir iki gün önceden de verebilirsiniz (${fatwa(49014)}). Camiler fitre miktarını her yıl duyurur.`,
          ],
        },
        {
          id: "kurban",
          h2: "Peki Kurban Bayramı ne zaman?",
          blocks: [
            `Kurban Bayramı iki aydan biraz uzun bir süre sonra gelir. **${d.eidLong}** günü bekleniyor. Ayrıntılar için [Kurban Bayramı takvimine bakın](${to("date-aid-al-adha")}).`,
          ],
        },
        "booking",
        {
          id: "gelecek",
          h2: "Gelecek yıllarda Ramazan ne zaman?",
          blocks: [
            {
              table: {
                head: ["Yıl", "Orucun ilk günü", "Ramazan Bayramı"],
                rows: [
                  ["2027", "8 Şubat Pazartesi", "9 Mart Salı"],
                  ["2028", "28 Ocak Cuma", "26 Şubat Cumartesi"],
                  ["2029", "16 Ocak Salı", "14 Şubat Çarşamba"],
                ],
              },
            },
            `2028 ve 2029 tarihleri [Ümmü'l-Kura takvimine](${SRC.ummAlQura}) göre tahmindir; bir gün değişebilir.`,
          ],
        },
      ],
      faq: [
        { q: `Fransa'da Ramazan ${AID_YEAR} ne zaman başlıyor?`, a: `Fransa İslam Konseyi'ne (CFCM) göre ${r.start(0, "long")} günü. İlk teravih bir önceki akşam kılınır.` },
        { q: `Ramazan Bayramı ${AID_YEAR} ne zaman?`, a: `Fransa İslam Konseyi'ne (CFCM) göre ${r.fitr(0, "long")} günü. Hilalin görülmesini bekleyen bir cami bayramı bir gün sonra kutlayabilir.` },
        { q: "Ramazan Bayramı Fransa'da resmî tatil mi?", a: "Hayır. Çalışıyorsanız veya çocuğunuz okula gidiyorsa önceden izin isteyin." },
        { q: "Ramazan Bayramı ile Kurban Bayramı arasındaki fark nedir?", a: "Ramazan Bayramı, Ramazan ayının bitişidir. Kurban Bayramı'nda ise kurban kesilir." },
      ],
      related: ["date-aid-al-adha", "premiers-jours-dhoul-hijja", "jour-arafat", "un-mouton-par-famille"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "premiers-jours-dhoul-hijja",
      title: `Zilhicce'nin ilk 10 günü ${AID_YEAR}: tarihler ve ibadetler`,
      description: `Zilhicce'nin ilk on günü ${AID_YEAR} yılında ${d.day(-9)} ile ${d.eid} arasında bekleniyor. Oruç, tekbir, arefe günü ve bilinmesi gereken hadisler.`,
      breadcrumb: "Zilhicce'nin ilk on günü",
      category: "Dinî rehber",
      h1: ["Zilhicce'nin ilk on günü:", "tarihler ve ibadetler"],
      brief: [
        `**${d.day(-9)} ile ${d.eid} arası.** Tarihler henüz kesinleşmedi.`,
        "**İlk dokuz gün oruç tutmak tavsiye edilir**, özellikle de 9. gün, yani arefe günü.",
        "**Onuncu gün bayramdır**: o gün oruç tutulmaz.",
      ],
      sections: [
        {
          id: "tarih",
          h2: `${AID_YEAR} yılında hangi günlere denk geliyor?`,
          blocks: [
            {
              table: {
                head: ["Beklenen tarih", "Gün"],
                rows: [
                  [`${d.day(-10)} akşamı`, "Ay gün batımında başlar"],
                  [d.day(-9), "1 Zilhicce"],
                  [d.day(-2), "8 Zilhicce, hac ibadetleri başlar"],
                  [d.arafah, "9 Zilhicce, arefe günü"],
                  [d.eid, "10 Zilhicce, Kurban Bayramı"],
                ],
              },
            },
            "Ayın başlangıcı, bayramdan yaklaşık on gün önce duyurulur. Bir gün kayarsa bu tarihlerin hepsi kayar.",
          ],
        },
        {
          id: "fazilet",
          h2: "Bu günler neden önemli?",
          blocks: [
            { quote: "Peygamberimiz ﷺ, salih amellerin Allah'a bu on gündekinden daha sevimli olduğu başka gün bulunmadığını bildirmiştir.", source: "Buhârî (no. 969), İbn Abbas'tan" },
            `Bu günler Ramazan'ın son günlerinden daha mı faziletlidir? Sık verilen cevap şudur: günlerin en faziletlisi bu on gündür, gecelerin en faziletlisi ise Ramazan'ın son on gecesidir; çünkü Kadir Gecesi onların içindedir (${fatwa(49042)}).`,
          ],
        },
        {
          id: "oruc",
          h2: "Dokuz günün hepsinde oruç tutmak gerekir mi?",
          blocks: [
            `Hayır. Tavsiye edilir, farz değildir (${fatwa(41633)}). Yalnızca bir gün tutabilecekseniz [arefe gününü](${to("jour-arafat")}) seçin.`,
            `Bu günlerde tutulan her orucun bir yıllık oruca denk olduğunu okuyabilirsiniz. Hadis âlimleri bu rivayeti zayıf sayar (${fatwa(145046)}).`,
          ],
        },
        {
          id: "ibadet",
          h2: "Bu on günde neler yapılır?",
          blocks: [
            {
              ul: [
                "**Tekbir**, günün her saatinde: Allâhu ekber, Allâhu ekber, lâ ilâhe illallâhu vallâhu ekber, Allâhu ekber ve lillâhi'l-hamd. Başka şekilleri de vardır.",
                "**Salih ameller**: namaz, Kur'an okumak, sadaka, dua, akrabayı arayıp sormak.",
                "**Tövbe**: bu günlere güzel bir başlangıçtır.",
                `**Saç ve tırnak**: kurban kesecekseniz [sizin için neyin değiştiğini okuyun](${to("cheveux-ongles-aid")}).`,
              ],
            },
            `Arefe günü imsak vaktinden 13 Zilhicce'de güneş batana kadar, farz namazlardan sonra da tekbir getirilir (${fatwa(36627)}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: `Zilhicce ayı ${AID_YEAR} yılında ne zaman başlıyor?`, a: `${d.day(-9)} günü bekleniyor, henüz kesinleşmedi. Ay, bir önceki akşam gün batımında başlar.` },
        { q: "Yalnızca birkaç gün oruç tutabilir miyim?", a: "Evet. Bu oruç farz değildir, tavsiye edilir. Tutabildiğiniz günleri tutun." },
        { q: "Dokuz gün oruç tutuluyorsa neden on gün deniyor?", a: "Çünkü onuncu gün Kurban Bayramı'dır. O da on günden biridir, ama o gün oruç tutmak yasaktır." },
        { q: "Oruç tutamıyorsam ne yapabilirim?", a: "Hastalık, yolculuk, âdet veya emzirme durumunda da tekbir getirebilir, dua edebilir, Kur'an okuyabilir ve sadaka verebilirsiniz." },
      ],
      related: ["jour-arafat", "cheveux-ongles-aid", "date-aid-al-adha", "jours-sacrifice-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "jours-sacrifice-aid",
      title: `Kurban bayramın kaçıncı gününe kadar kesilir? ${AID_YEAR}`,
      description: `Kurban kesimi ${d.eid} günü bayram namazından sonra başlar. Mezhebe göre son gün ${d.day(2)} veya ${d.day(3)}. Teşrik günleri nedir?`,
      breadcrumb: "Kurban kesim günleri",
      category: "Dinî rehber",
      h1: ["Kurban, bayramın", "kaçıncı gününe kadar kesilir?"],
      brief: [
        `**Başlangıç: ${d.eid}**, bayram namazından sonra. Tarih henüz kesinleşmedi.`,
        `**Âlimlerin çoğuna göre son gün: ${d.day(2)}** (12 Zilhicce, bayramın 3. günü), gün batımına kadar.`,
        `**Şâfiî mezhebine ve bazı âlimlere göre son gün: ${d.day(3)}** (13 Zilhicce, bayramın 4. günü), gün batımına kadar.`,
      ],
      sections: [
        {
          id: "mezhepler",
          h2: "Mezheplere göre son gün",
          blocks: [
            {
              table: {
                head: ["Mezhep", "Son gün", "Beklenen tarih"],
                rows: [
                  ["Hanefî", "12 Zilhicce", d.day(2)],
                  ["Mâlikî", "12 Zilhicce", d.day(2)],
                  ["Hanbelî", "12 Zilhicce. İbn Teymiyye ve başka âlimlere göre 13 Zilhicce", `${d.day(2)} veya ${d.day(3)}`],
                  ["Şâfiî", "13 Zilhicce", d.day(3)],
                ],
              },
            },
            `İbn Useymîn ve Suudi Arabistan Daimî Fetva Kurulu da 13 Zilhicce görüşündedir (${fatwa(36651)}). Mısır Fetva Kurumu (Dârü'l-İftâ) aynı görüşü benimser, ama ihtilaftan uzak durmak için kurbanın 12 Zilhicce'de güneş batmadan kesilmesini tavsiye eder ([Dârü'l-İftâ, Fransızca](${S.dateLimite.url})).`,
          ],
        },
        {
          id: "baslangic",
          h2: "Neden namaz beklenir?",
          blocks: [
            "Bayram namazından önce kesilen hayvan kurban sayılmaz. Peygamberimiz ﷺ, namazdan önce kesenlere kurbanlarını yeniden kesmelerini söylemiştir (Buhârî ve Müslim).",
            `Kurbanı erken kesmek daha faziletlidir: ilk gün ikinciden, ikinci gün üçüncüden iyidir. İbn Useymîn'e göre gece kesmek caizdir, ama gündüz kesmek daha iyidir (${fatwa(36651)}).`,
          ],
        },
        {
          id: "tesrik",
          h2: "Teşrik günleri nedir?",
          blocks: [
            `Bayramın ilk gününü izleyen üç gündür: 11, 12 ve 13 Zilhicce, yani ${d.day(1)} ile ${d.day(3)} arası.`,
            {
              ul: [
                "**Oruç tutulmaz.** Peygamberimiz ﷺ bu günleri yeme, içme ve Allah'ı anma günleri olarak nitelemiştir (Müslim, no. 1141). Yalnızca bazı hacılar bunun dışındadır.",
                "**Tekbir getirilir**, özellikle farz namazlardan sonra, 13 Zilhicce'de güneş batana kadar.",
              ],
            },
            `Kaynaklar: ${fatwa(42106)} ve ${fatwa(36627)}.`,
          ],
        },
        {
          id: "vekalet",
          h2: "Kurbanınızı vekâletle kestiriyorsanız",
          blocks: [
            "Kesimin hangi günlerde ve hangi namazdan sonra yapıldığını sorun. 12 Zilhicce'yi son gün kabul eden görüşe uyuyorsanız bunu ödeme yapmadan önce söyleyin. Qurbaniya'yı tercih ederseniz sipariş vermeden önce bize yazın.",
            `Kurbanın kesildiği ülke bayramı sizinle aynı gün kutlamıyorsa [âlimlerin görüşlerini okuyun](${to("sacrifice-aid-etranger")}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Kurban bayramın ikinci veya üçüncü günü kesilir mi?", a: "Evet. Bütün mezhepler 10, 11 ve 12 Zilhicce'yi kabul eder. 13 Zilhicce, yani bayramın dördüncü günü ise ihtilaflıdır." },
        { q: "Bayram namazından önce kurban kesilir mi?", a: "Hayır. Namazın bitmesini beklemek gerekir; yoksa kurban yeniden kesilir." },
        { q: "Kurban zamanında kesilmediyse ne olur?", a: "13 Zilhicce'den sonra kesilen hayvan, kural olarak artık bayram kurbanı sayılmaz. Bazı âlimler, ihmal olmadan bir engel çıktıysa istisna tanır. İmamınıza danışın." },
        { q: "Teşrik günlerinde oruç tutulur mu?", a: "Hayır. Yalnızca kesecek kurbanı olmayan bazı hacılar tutabilir." },
      ],
      related: ["date-aid-al-adha", "priere-aid-al-adha", "sacrifice-aid-etranger", "age-mouton-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "priere-aid-al-adha",
      title: `Kurban Bayramı namazı ${AID_YEAR}: saat kaçta, nasıl kılınır?`,
      description: `Kurban Bayramı namazı ${AID_YEAR} yılında ${d.eid} sabahı bekleniyor. Fransa'da şehirlere göre saatler, tekbir sayısı, hutbe ve namaz öncesi.`,
      breadcrumb: "Bayram namazı",
      category: "Dinî rehber",
      h1: [`Kurban Bayramı namazı ${AID_YEAR}:`, "saat kaçta, nasıl kılınır?"],
      brief: [
        `**Ne zaman?** ${d.eid} sabahı, güneş doğduktan sonra ve öğleden önce. Tarih henüz kesinleşmedi.`,
        "**Nasıl?** İlave tekbirlerle iki rekât, ardından hutbe.",
        "**Kurban** ancak bundan sonra kesilir.",
      ],
      sections: [
        {
          id: "saat",
          h2: "Bayram namazı saat kaçta?",
          blocks: [
            "Fransa genelinde ortak bir saat yoktur. Saati her cami kendisi belirler, bazı camilerde namaz birkaç kez kılınır. Namaz, güneş doğmadan kılınamaz. O gün güneşin doğuşu yaklaşık olarak şöyledir:",
            { table: { head: ["Şehir", "Güneşin doğuşu"], rows: EID_SUNRISES } },
            "Bunlar namaz saati değildir; namaz biraz daha geç kılınır. Camiler saati birkaç gün önceden duyurur.",
          ],
        },
        {
          id: "kilinis",
          h2: "Bayram namazı nasıl kılınır?",
          blocks: [
            {
              ul: [
                "**Birinci rekât**: iftitah tekbiri, ilave tekbirler, sonra Fâtiha ve bir sure.",
                "**İkinci rekât**: yine ilave tekbirler, Fâtiha ve bir sure.",
                "**Namazdan sonra**: imamın hutbesi.",
              ],
            },
            "İlave tekbirlerin (zevâid tekbirleri) sayısı mezhebe göre değişir:",
            {
              table: {
                head: ["Mezhep", "1. rekât", "2. rekât"],
                rows: [
                  ["Hanefî", "3", "3, kıraatten sonra"],
                  ["Mâlikî ve Hanbelî", "6", "5"],
                  ["Şâfiî", "7", "5"],
                ],
              },
            },
            `Bu sayılara iftitah tekbiri ve ikinci rekâta kalkış tekbiri dahil değildir (${fatwa(224032)}). Sizin bildiğinizden farklı kıldırsa bile imama uymanız yeterlidir.`,
          ],
        },
        {
          id: "hukum",
          h2: "Bayram namazı farz mı?",
          blocks: [
            `Bu konuda görüşler farklıdır (${fatwa(48983)}):`,
            {
              ul: [
                "**Hanefîler**: yükümlü olan her erkeğe vaciptir.",
                "**Mâlikîler ve Şâfiîler**: müekked sünnettir, yani kuvvetle tavsiye edilir.",
                "**Hanbelîler**: farz-ı kifâyedir. Yeterli sayıda kişi kılarsa diğerlerinden yükümlülük kalkar.",
              ],
            },
            "Kadınlar da davetlidir. Peygamberimiz ﷺ, âdetli olanlar dahil kadınların o gün namaz yerine çıkmasını istemiştir; âdetli kadınlar namaz kılmadan orada bulunur (Buhârî, no. 324, ve Müslim, no. 890).",
          ],
        },
        {
          id: "once",
          h2: "Camiye gitmeden önce",
          blocks: [
            {
              ul: [
                "Gusül abdesti alın.",
                "Yolda tekbir getirin.",
                "Namazdan önce değil, sonra yiyin. Kurbanınızı kendiniz kesiyorsanız ilk olarak onun etinden yemek âdettir.",
              ],
            },
            `Ramazan Bayramı'nda ise tersidir: evden çıkmadan önce birkaç hurma yenir (${fatwa(36442)}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Kurban Bayramı namazı saat kaçta kılınır?", a: "Sabah, güneş doğduktan sonra ve öğleden önce. Saati her cami kendisi belirler; kendi caminize sorun." },
        { q: "Bayram namazı kaç rekâttır?", a: "İki rekâttır ve ilave tekbirleri vardır. Bu tekbirlerin sayısı mezhebe göre değişir." },
        { q: "Kadınlar bayram namazına gidebilir mi?", a: "Evet. Peygamberimiz ﷺ kadınları buna teşvik etmiştir. Âdetli kadınlar namaz kılmadan orada bulunur." },
        { q: "Namazdan önce kurban kesebilir miyim?", a: "Hayır. Kurban namazdan sonra kesilir." },
      ],
      related: ["date-aid-al-adha", "jours-sacrifice-aid", "jour-arafat", "premiers-jours-dhoul-hijja"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "sacrifice-aid-etranger",
      title: "Yurt dışında kurban kestirmek caiz mi?",
      description: "Kurbanı başka bir ülkede kestirmek: dört mezhebin görüşü, karşı çıkan âlimler, hangi ülkenin bayram tarihine uyulacağı ve etin tamamını dağıtmak.",
      breadcrumb: "Yurt dışında kurban",
      category: "Dinî rehber",
      h1: ["Yurt dışında kurban kestirmek", "caiz mi?"],
      brief: [
        "**Vekâlet vermek caizdir.** Kurbanınızı kesmesi için bir kişiyi veya kuruluşu vekil tayin edebilirsiniz.",
        "**Başka bir ülkede kestirmek ihtilaflıdır.** Birçok âlim kurbanın yaşanılan yerde kesilmesini tercih eder. Bazıları, ihtiyacın daha fazla olduğu başka yerlerde kesilmesini de kabul eder.",
        "**Etin tamamını dağıtmak**, âlimlerin çoğuna göre caizdir.",
      ],
      sections: [
        {
          id: "vekalet",
          h2: "Kurbanı başkasına kestirmek caiz mi?",
          blocks: [
            `Evet. Peygamberimiz ﷺ altmış üç hayvanı kendi eliyle kesmiş, kalanını Hz. Ali'ye bırakmıştır (Müslim, no. 1218). Yine de kurbanı kendiniz kesmeniz, en azından kesimde bulunmanız daha faziletlidir (${fatwa(175475)}).`,
            `Bir kuruluşa da vekâlet verebilirsiniz. Mısır Fetva Kurumu (Dârü'l-İftâ), bağışçılar adına kurban kesip etini dağıtan bir dernek için bunu onaylamıştır ([Dârü'l-İftâ, Fransızca](${S.mandatOrganisme.url})).`,
          ],
        },
        {
          id: "mezhepler",
          h2: "Dört mezhep başka bir ülke için ne diyor?",
          blocks: [
            `Fakihler, kurbanın yaşanılan yerin dışına nakledilmesini tartışmıştır. Suriyeli âlim Vehbe Zuhaylî mezheplerin görüşlerini şöyle özetler (${fatwa(175475)}):`,
            {
              table: {
                head: ["Mezhep", "Görüş"],
                rows: [
                  ["Hanefî", "Geçerlidir ama mekruhtur. Kişinin akrabalarına veya daha muhtaç olanlara gönderilmesi bunun dışındadır."],
                  ["Mâlikî", "Yaklaşık 85 km'den uzağa nakledilmesi caiz değildir; daha muhtaç olanlar bunun dışındadır. O durumda büyük kısmı onlara gönderilir, kalanı yerinde dağıtılır."],
                  ["Şâfiî ve Hanbelî", "Bu mesafeden uzağa nakledilmesi caiz değildir, ama yapılmışsa kurban geçerlidir."],
                ],
              },
            },
            "Zuhaylî, bazı çağdaş âlimlerin en muhtaç Müslümanlar için buna izin verdiğini ekler. Suudi âlim İbn Cibrîn de bir yardım kuruluşuna bu yönde görüş bildirmiştir.",
          ],
        },
        {
          id: "karsi",
          h2: "Bazı âlimler neden tavsiye etmiyor?",
          blocks: [
            `İbn Useymîn, kurbanın başka yerde kesilmesi için para göndermeyi hata sayar (${fatwa(143611)}). Gerekçeleri bilinmeye değer:`,
            {
              ul: [
                "Kurban, yaşadığınız yerde yaşatılması gereken bir ibadettir.",
                "Kurbanı kendiniz kesmez, kesimde de bulunmazsınız.",
                "Etinden yemez, komşularınızla paylaşmazsınız.",
                "Hayvanın vaktinde ve usulüne uygun kesilip kesilmediğini bilemezsiniz.",
              ],
            },
            `Siz de bu görüşteyseniz Fransa'da, onaylı bir kesimhanede kurban ayırtın: [fiyatlara ve sorulacak sorulara bakın](${to("prix-mouton-aid")}).`,
          ],
        },
        {
          id: "tarih",
          h2: "İki ülkede bayram farklı günlerdeyse hangisi geçerli?",
          blocks: [
            `Kurban bayram namazından sonra kesilir. Arada yalnızca saat farkı varsa Mısır Fetva Kurumu kurbanın kesildiği yeri esas alır ([Dârü'l-İftâ, Fransızca](${S.mandatOrganisme.url})).`,
            `Bayram iki ülkede aynı güne denk gelmiyorsa görüşler ayrılır. Kimilerine göre yalnızca hayvanın kesildiği ülke esastır. Kimilerine göre ise kesim günü iki ülkede de geçerli olmalıdır ([Askimam 83375, İngilizce](${S.datesDifferentes.url})).`,
            `Son gün, âlimlerin çoğuna göre 12 Zilhicce'dir. Şâfiî mezhebi dahil bazılarına göre ise 13 Zilhicce'dir. Ayrıntılar için [mezheplere göre son güne bakın](${to("jours-sacrifice-aid")}).`,
          ],
        },
        {
          id: "et",
          h2: "Kurban etinin tamamı dağıtılabilir mi?",
          blocks: [
            `Evet, âlimlerin çoğuna göre dağıtılabilir. Kurbanınızın etinden yemek zorunlu değildir; hepsini sadaka olarak verebilirsiniz ([Dârü'l-İftâ, Fransızca](${S.toutDonner.url})). Bazı âlimler ise bir kısmından yemek gerektiği görüşündedir (${fatwa(143611)}).`,
          ],
        },
        {
          id: "sorular",
          h2: "Vekâlet vermeden önce neler sorulmalı?",
          blocks: [
            {
              ul: [
                "Kurban hangi ülkede, hangi tarihlerde kesiliyor?",
                `Adıma bütün bir koyun ayrılıyor mu? Bazı âlimler her hayvanın belli bir kişiye ait olmasını şart koşar (${fatwa(436389)}).`,
                "Kurbanı kim, hangi namazdan sonra kesiyor?",
                "Kanıt olarak ne alacağım?",
                "Et kime veriliyor?",
                "Kurban kesilemezse ne oluyor?",
              ],
            },
            `Qurbaniya'da kurban Madagaskar'da, adını verdiğiniz kişi için kesilir ve etin tamamı oradaki ihtiyaç sahibi ailelere dağıtılır. Size adınıza özel bir video gönderilir. Fiyat ${PRICE_AMOUNT} €. Sipariş sayfası Fransızcadır. [Adımları görün](${to("sacrifice-aid-en-ligne-comment-ca-marche")}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Kurbanımı başka bir ülkede kestirebilir miyim?", a: "Görüşler farklıdır. Bazı âlimler, özellikle daha muhtaç Müslümanlara yardım için bunu kabul eder. Bazıları kurbanın yaşanılan yerde kesilmesini ister. Tereddüt ederseniz imamınıza danışın." },
        { q: "Hangi tarih esas alınır: Fransa mı, kurbanın kesildiği ülke mi?", a: "Görüşler farklıdır. Bazı âlimler hayvanın kesildiği ülkenin tarihini esas alır. Bazıları iki ülkede de geçerli bir gün şart koşar." },
        { q: "Kurbanımın etinden yemek zorunda mıyım?", a: "Âlimlerin çoğuna göre zorunlu değildir. Bazıları ise bir kısmından yemek gerektiği görüşündedir." },
        { q: "Kesimde bulunmasam olur mu?", a: "Evet. Kesimde bulunmak tavsiye edilir, zorunlu değildir." },
      ],
      related: ["sacrifice-aid-en-ligne-comment-ca-marche", "jours-sacrifice-aid", "un-mouton-par-famille", "don-association-sacrifice-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "un-mouton-par-famille",
      title: "Bir kurban bütün aile için yeterli mi?",
      description: "Aile için bir koyun mu, kişi başına bir koyun mu? Mezheplerin görüşü, kimler aynı haneden sayılır; eşler, anne baba ve yetişkin çocukların durumu.",
      breadcrumb: "Aile için bir kurban",
      category: "Dinî rehber",
      h1: ["Bir koyun", "bütün aile için yeterli mi?"],
      brief: [
        "**Âlimlerin çoğuna göre evet**: bir koyun, kurbanı kesen kişiye ve ev halkına yeter.",
        "**Hanefî mezhebi bundan ayrılır**: yükümlülük kişiseldir, şartları taşıyan her yetişkin için ayrıdır.",
        "**Kendi evinde yaşayan yetişkin çocuk** kendi kurbanını keser.",
      ],
      sections: [
        {
          id: "delil",
          h2: "Bu görüş neye dayanıyor?",
          blocks: [
            "Sahâbeden Ebû Eyyûb'a, Peygamberimiz ﷺ zamanında kurbanların nasıl kesildiği sorulmuştur. O da bir kişinin kendisi ve ailesi için bir koyun kestiğini, etinden hem yediklerini hem ikram ettiklerini söylemiştir (Tirmizî, no. 1505).",
            `Âlimlerin çoğu bu rivayete dayanır. Hanefîler ise farklı düşünür (${fatwa(160395)}): onlara göre malî güç başta olmak üzere şartları taşıyan her yetişkin kendi kurbanıyla yükümlüdür.`,
          ],
        },
        {
          id: "hane",
          h2: "Kimler aynı haneden sayılır?",
          blocks: [
            `Görüşler farklıdır. Mâlikî mezhebi, bir yakını kurbana ortak etmek için üç şart arar (${fatwa(160395)}):`,
            { ul: ["akraba olması;", "aynı çatı altında yaşaması;", "geçimini kurbanı kesen kişinin sağlaması."] },
            `Eş de buna dahildir (${fatwa(96741)}). Başta Şâfiîler olmak üzere bazı âlimlerin tanımı daha geniştir: birlikte yaşayan herkes veya geçimini aynı kişinin sağladığı herkes.`,
          ],
        },
        {
          id: "durumlar",
          h2: "Sık karşılaşılan durumlar",
          blocks: [
            "Bu tabloda çoğunluğun görüşü esas alınmıştır. Görüşlerin ayrıldığı yerde Mâlikîlerin hane tanımına uyulmuştur.",
            {
              table: {
                head: ["Durum", "Kaç koyun?"],
                rows: [
                  ["Karı koca, bakmakla yükümlü oldukları çocuk olsun olmasın", "Bir"],
                  ["Sizinle yaşayan ve geçimini sizin sağladığınız yaşlı anne veya baba", "Sizinki yeter"],
                  ["Kendi evi olan yetişkin çocuk", "Gücü yetiyorsa kendisi için bir"],
                  ["Ayrı evleri olan iki kardeş", "Her hane için bir"],
                  ["Aynı çatı altında birkaç aile", "Görüşler farklı: imamınıza danışın"],
                ],
              },
            },
            "Hanefî mezhebine uyuyorsanız şartları taşıyan her yetişkin için bir koyun hesaplayın. Şartları belirlemede imamınız size yardımcı olabilir.",
          ],
        },
        {
          id: "ortaklik",
          h2: "Koyuna ortak olunur mu?",
          blocks: [
            `Bir koyun yalnızca bir kişi adına kurban edilir; bu kişi ailesini sevabına ortak edebilir. Yani iki kişi, yarısını biri yarısını diğeri ödeyerek bir koyunu iki kurban sayamaz. Buna karşılık kadın, kurban alması için kocasına para verebilir; kocası da ona verebilir (${fatwa(296398)}).`,
          ],
        },
        {
          id: "isim",
          h2: "Siparişte kimin adı yazılmalı?",
          blocks: [
            "Ev halkınız için tek koyun yeterliyse kurbanı kesen kişinin adını yazın. Ailesini buna ortak etmeye o niyet eder; niyet kalpte olur.",
            `Qurbaniya'dan en az 1, en fazla ${MAX_QUANTITY_PER_ORDER} koyun sipariş edebilirsiniz; her koyun tek bir kişi adına kesilir. Gereğinden fazla koyun almayın: tereddüt ederseniz önce imamınıza danışın.`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Karı koca için kaç kurban gerekir?", a: "Âlimlerin çoğuna göre bir kurban yeter. Hanefî mezhebinde ise malî güç başta olmak üzere şartları taşıyan her eş kendi kurbanını keser." },
        { q: "İki kişi ortak bir koyun alıp parasını bölüşebilir mi?", a: "Hayır, bir koyun iki kurban yerine geçmez. Ama biri diğerine kendi kurbanını alması için yardım edebilir." },
        { q: "Kalabalık bir aile birkaç koyun mu kesmeli?", a: "Âlimlerin çoğuna göre hayır: evdeki kişi sayısı bir şeyi değiştirmez." },
      ],
      related: ["sacrifice-aid-defunt", "sacrifice-aid-etranger", "age-mouton-aid", "prix-mouton-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "sacrifice-aid-defunt",
      title: "Ölmüş anne baba için kurban kesilir mi?",
      description: "Vefat etmiş anne baba veya hayattaki bir yakın için kurban kesilir mi? Ayırt edilmesi gereken üç durum, mezheplerin görüşü ve siparişte yazılacak ad.",
      breadcrumb: "Vefat eden veya bir yakın için",
      category: "Dinî rehber",
      h1: ["Vefat eden veya bir yakınınız için", "kurban kesilir mi?"],
      brief: [
        "**Vefat etmiş yakınlarınızı kendi kurbanınıza ortak etmek** caizdir: en kolay yol budur.",
        "**Kurban kesilmesini vasiyet etmişlerse**, imkânsız olmadıkça vasiyetleri yerine getirilir.",
        "**Vasiyet yokken yalnızca ölen kişi için ayrı bir koyun kesmek** ihtilaflıdır: birçok âlim caiz görür, bazıları görmez.",
      ],
      sections: [
        {
          id: "uc-durum",
          h2: "Vefat eden için: üç durum",
          blocks: [
            `İbn Useymîn üç durumu birbirinden ayırır (${fatwa(36596)}):`,
            {
              ul: [
                "**Kendiniz ve aileniz için kesersiniz; hayatta olanları da vefat edenleri de niyetinize katarsınız.** Bu caizdir.",
                "**Vefat eden kişi kurban kesilmesini vasiyet etmiştir.** İmkânsız olmadıkça vasiyeti yerine getirilir.",
                "**Kendi isteğinizle, yalnızca onun için bir koyun kesersiniz.** İbn Useymîn bunu caiz görür, ama Peygamberimizin ﷺ uygulaması saymaz; çünkü o, vefat eden bir yakını için ayrıca kurban kesmemiştir.",
              ],
            },
          ],
        },
        {
          id: "mezhepler",
          h2: "Yalnızca ölen kişi için kurban: mezhepler ne diyor?",
          blocks: [
            `Ürdün Fetva Kurumu (Dârü'l-İftâ), vasiyet olmasa da bunu caiz görür; Hanefî, Hanbelî ve Mâlikî âlimleri ile bazı Şâfiîleri kaynak gösterir ([Ürdün Dârü'l-İftâ, İngilizce](${S.defuntJordanie.url})). Caiz görmek, hepsinin bunu tavsiye ettiği anlamına gelmez. Bu görüş Peygamberimizin ﷺ bir duasına dayanır: bir koç keserken Allah'tan onu kendisinden, ailesinden ve ümmetinden kabul etmesini istemiştir. Ümmetinden bazıları o sırada vefat etmişti.`,
            "Başta Şâfiîler olmak üzere bazı âlimler ise vasiyet yoksa bunu kabul etmez. Hangi görüşe uyacağınızı imamınıza sorun.",
          ],
        },
        {
          id: "oncelik",
          h2: "Önce kimin için kesmeli?",
          blocks: [
            `Vasiyet yoksa ve gücünüz tek bir koyuna yetiyorsa kendiniz ve ev halkınız için kesin, vefat etmiş yakınlarınızı da niyetinize katın. İbn Useymîn'in tavsiyesi budur: bu kurbanın faydası ailenin sağ olanlarına da ölmüşlerine de ulaşır (${fatwa(36596)}).`,
          ],
        },
        {
          id: "hayatta",
          h2: "Hayattaki bir yakınınız için",
          blocks: [
            "Anne babanıza veya bir arkadaşınıza kurban hediye etmek mi istiyorsunuz? Önce onayını alın. Kurban bir ibadettir: kendisinin niyet etmesi ve size vekâlet vermesi gerekir.",
            `Kendi evinde kesilen kurbanın ona yetip yetmediğine de bakın: [çoğu zaman bir koyun bütün aileye yeter](${to("un-mouton-par-famille")}).`,
          ],
        },
        {
          id: "isim",
          h2: "Siparişte hangi ad yazılmalı?",
          blocks: [
            {
              ul: [
                "**Kendiniz ve vefat edenler dahil aileniz için**: kendi adınız.",
                "**Yalnızca vefat eden bir kişi için**: onun adı.",
                "**Hayattaki bir yakınınız için**: onayını alarak onun adı.",
              ],
            },
            "Qurbaniya'da, kesim sırasında sizin verdiğiniz ad söylenir. Video size e-posta ile gönderilir.",
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Vefat etmiş annem veya babam için kurban kesebilir miyim?", a: "Birçok âlime göre evet, ama hepsi aynı görüşte değildir. Onları kendi kurbanınıza ortak etmeniz de mümkündür." },
        { q: "Vefat eden için ayrı bir koyun gerekir mi?", a: "Her zaman değil. Kendiniz ve aileniz için keserken vefat etmiş yakınlarınızı da niyetinize katabilirsiniz. Vasiyet ise ayrı bir durumdur." },
        { q: "Hayattaki bir yakınıma kurban hediye edebilir miyim?", a: "Evet, onunla anlaşırsanız. Kurbanın kendi adına kesilmesi için size vekâlet verir." },
        { q: "Siparişte hangi adı yazmalıyım?", a: "Ödemeyi siz yapsanız bile kurban kimin için kesiliyorsa onun adını yazın." },
      ],
      related: ["un-mouton-par-famille", "sacrifice-aid-etranger", "cheveux-ongles-aid", "sacrifice-aid-en-ligne-comment-ca-marche"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "cheveux-ongles-aid",
      title: `Kurban kesecek kişi saç ve tırnak kesebilir mi? ${AID_YEAR}`,
      description: `Kurban Bayramı ${AID_YEAR} öncesinde saç ve tırnak kesmek: hangi tarihten itibaren kesilmez, bu kimi ilgilendirir, unutursanız veya vekâlet verirseniz ne olur?`,
      breadcrumb: "Saç ve tırnak",
      category: "Dinî rehber",
      h1: ["Kurbandan önce saç ve tırnak:", "ne yapmalı?"],
      brief: [
        "**Kim için?** Kurbanı kesen veya kestiren kişi için. Bazı âlimlere göre ailesini ilgilendirmez.",
        `**Ne zaman?** Zilhicce'nin başından kurban kesilene kadar. Ayın ${d.day(-9)} günü başlaması bekleniyor.`,
        "**Unutursanız?** Kurbanınız yine geçerlidir.",
      ],
      sections: [
        {
          id: "hadis",
          h2: "Hadis ne diyor?",
          blocks: [
            { quote: "Peygamberimiz ﷺ, Zilhicce hilali görülünce kurban kesmek isteyenlerin saçlarını ve tırnaklarını kesmemelerini söylemiştir.", source: "Müslim (no. 1977), Ümmü Seleme'den" },
          ],
        },
        {
          id: "mezhepler",
          h2: "Zorunlu mu, tavsiye mi?",
          blocks: [
            `Mezhepler bu hadise aynı hükmü vermez ([AlMaghrib Institute, İngilizce](${S.cheveuxEcoles.url})):`,
            {
              table: {
                head: ["Mezhep", "Saç veya tırnak kesmek"],
                rows: [
                  ["Hanefî", "Ebû Hanîfe'ye göre caizdir. Sonraki bazı Hanefîler kesmemeyi tavsiye etmiştir."],
                  ["Mâlikî ve Şâfiî", "Mekruhtur, ama günah değildir"],
                  ["Hanbelî", "Haramdır"],
                ],
              },
            },
            "Zorunlu görmeyenler Hz. Âişe'nin bir rivayetine dayanır: Peygamberimiz ﷺ Mekke'de kesilmek üzere kurbanlık göndermiş, bu yüzden kendisine hiçbir şeyi yasaklamamıştır.",
          ],
        },
        {
          id: "tarih",
          h2: `${AID_YEAR} yılında hangi tarihten itibaren?`,
          blocks: [
            `1 Zilhicce'nin ${d.day(-9)} gününe denk gelmesi bekleniyor. Hicrî takvimde gün, güneşin batmasıyla başlar; yani süre bir önceki akşam başlar. Bu tarih, [bayram tarihi](${to("date-aid-al-adha")}) gibi, bayramdan yaklaşık on gün önce kesinleşir.`,
            "Saçınızı veya tırnaklarınızı kesecekseniz bu tarihten önce kesin.",
          ],
        },
        {
          id: "vekalet",
          h2: "Kurbanınızı başkası kesiyorsa",
          blocks: [
            `Kurban sizin adınıza kesiliyorsa bıçağı başkası tutsa da bu konu sizi ilgilendirir. Sizin yerinize keseni ise ilgilendirmez (${fatwa(36567)}).`,
            "Süre, video geldiğinde değil, hayvan kesildiğinde biter. Kesimde bulunmadığınız için en güvenlisi onay gelmesini beklemektir. Qurbaniya'da bu onay, adınıza özel videodur.",
          ],
        },
        {
          id: "istisnalar",
          h2: "Unutmak, kırık tırnak, zorunlu hâller",
          blocks: [
            {
              ul: [
                "**Unuttunuz veya bilmiyordunuz**: günahı yoktur.",
                "**Acıyan kırık bir tırnak, tedavi edilecek bir yara**: gereken kadarını kesebilirsiniz.",
                "**Kendiliğinden dökülen saç**: bir sakıncası yoktur.",
              ],
            },
            `Her durumda kurban geçerlidir (${fatwa(36567)}). Aile fertleriyle ilgili deliller için bakınız: ${fatwa(33743)}.`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Saç ve tırnak ne zamana kadar kesilmez?", a: "Kurbanınız kesilene kadar. Önemli olan bayram namazının değil, kesimin saatidir." },
        { q: "Unutup tırnaklarımı kestim. Kurbanım geçerli mi?", a: "Evet. Kefaret gerekmez, unutmanın günahı da yoktur." },
        { q: "Bu durum eşim ve çocuklarım için de geçerli mi?", a: "İbn Bâz ve İbn Useymîn'e göre hayır: yalnızca kurbanı kesen kişi için geçerlidir. Başka bir görüş de vardır." },
        { q: "Kurban kesmeye ay başladıktan sonra karar verirsem?", a: "Karar verdiğiniz andan itibaren uyarsınız. Daha önce kestikleriniz sorun olmaz." },
      ],
      related: ["premiers-jours-dhoul-hijja", "date-aid-al-adha", "sacrifice-aid-etranger", "jour-arafat"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "age-mouton-aid",
      title: "Kurbanlık koyun kaç aylık olmalı: 6 ay mı, 1 yıl mı?",
      description: "Dört mezhebe göre kurbanlık koyunun en küçük yaşı, kurbanı geçersiz kılan kusurlar ve ödeme yapmadan önce satıcıya sorulması gereken sorular.",
      breadcrumb: "Kurbanlığın yaşı ve şartları",
      category: "Pratik rehber",
      h1: ["Kurbanlık koyun", "kaç aylık olmalı?"],
      brief: [
        "**Altı ayını doldurmuş**: Hanbelî mezhebine göre; bir yaşında gösteriyorsa Hanefî mezhebine göre de.",
        "**Bir yaşını doldurmuş**: Mâlikî ve Şâfiî mezheplerine göre.",
        "**Dört kusur kurbana engeldir**: açıkça tek gözü kör, hasta, topal veya çok zayıf olması.",
      ],
      sections: [
        {
          id: "yas",
          h2: "Mezheplere göre en küçük yaş",
          blocks: [
            {
              table: {
                head: ["Mezhep", "Koyun", "Keçi"],
                rows: [
                  ["Hanefî", "6 ay, bir yaşında gösteriyorsa", "1 yaş"],
                  ["Mâlikî", "1 yaş", "1 yaş"],
                  ["Şâfiî", "1 yaş", "2 yaş"],
                  ["Hanbelî", "6 ay", "1 yaş"],
                ],
              },
            },
            `Hayvanın bu yaşı doldurmuş olması gerekir (${fatwa(41899)}). Daha yaşlı bir hayvan da bu şartı karşılar. Hanefîlere göre altı aylık koyun, uzaktan bakıldığında bir yaşında sanılacak kadar gösterişli olmalıdır ([Answers to Fatawa 118713, İngilizce](${S.ageHanafite.url})).`,
            "Koyunda bu fark nereden geliyor? Bir hadis yetişkin hayvan kesilmesini ister, bu zorsa daha genç bir koyunu kabul eder (Müslim, no. 1963). Hadiste bu koyun için geçen Arapça \"cezea\" kelimesini mezhepler aynı yaşla açıklamaz.",
          ],
        },
        {
          id: "kusurlar",
          h2: "Kurbana engel olan dört kusur",
          blocks: [
            `Peygamberimiz ﷺ, Berâ b. Âzib'in rivayet ettiği hadiste dört kusur saymıştır (${fatwa(36755)}):`,
            {
              ul: [
                "bir gözünün kör olduğu açıkça belli olan;",
                "hastalığı açıkça belli olan, sağlığı veya eti bundan etkilenen;",
                "sürüye ayak uyduramayacak kadar topal olan;",
                "kemiklerinde ilik kalmayacak kadar zayıf olan hayvan.",
              ],
            },
            "Daha ağır kusurlar da engeldir: iki gözü kör veya bir bacağı kesik hayvan kurban edilmez.",
          ],
        },
        {
          id: "sartlar",
          h2: "Diğer şartlar",
          blocks: [
            {
              ul: [
                "**Türü**: koyun, keçi, sığır veya deve.",
                "**Mülkiyeti**: hayvan sizindir veya sahibi onu kurban etmenize izin vermiştir. Satın alması için birine vekâlet verebilirsiniz. Hayvan rehin verilmiş olmamalıdır.",
                `**Vakti**: bayram namazından sonra, asla önce değil. Bkz. [kurban kesim günleri](${to("jours-sacrifice-aid")}).`,
              ],
            },
          ],
        },
        {
          id: "sorular",
          h2: "Ödeme yapmadan önce neler sorulmalı?",
          blocks: [
            {
              ul: [
                "Hayvan tam olarak kaç aylık ve bunu nereden biliyorsunuz?",
                "Sağlığını kim, ne zaman kontrol ediyor?",
                "Bayramdan önce hastalanır veya yaralanırsa ne yapıyorsunuz?",
              ],
            },
            "Bu sorular çiftlik, kasap ve vekâletle kurban hizmetleri için geçerlidir; bizim hizmetimiz de buna dahildir.",
            "Qurbaniya'da koyunlar bir yaşından büyüktür. Böylece dört mezhebin yaş şartını da karşılarlar. Başka bir sorunuz varsa sipariş vermeden önce bize yazın.",
          ],
        },
        {
          id: "madagaskar",
          h2: "Bazı koyunlar neden keçiye benziyor?",
          blocks: [
            "Sıcak ülkelerde birçok koyun kısa tüylü ve yünsüzdür. Kurbanlarımızın kesildiği Madagaskar'da da böyledir. Bunlar gerçekten koyundur: yün, kurbanın şartlarından değildir.",
          ],
        },
        "booking",
      ],
      faq: [
        { q: "Altı aylık kuzu kurban olur mu?", a: "Hanbelî mezhebine göre olur. Hanefî mezhebi, bir yaşında gösterecek kadar gelişmişse kabul eder. Mâlikî ve Şâfiî mezhepleri bir yaşını doldurmuş olmasını şart koşar." },
        { q: "Keçi kurban edilir mi?", a: "Evet. Bir yaşını, Şâfiî mezhebine göre ise iki yaşını doldurmuş olmalıdır." },
        { q: "Dişi koyun kurban olur mu?", a: "Evet. Şartlar hayvanın türü, yaşı ve sağlığıyla ilgilidir." },
        { q: "Hayvan yaşını doldurmamışsa ne olur?", a: "Kurban geçerli olmaz. Âlimler bir alt yaş sınırı olduğunda birleşir, koyunun tam yaşında ise ayrılır." },
      ],
      related: ["prix-mouton-aid", "sacrifice-aid-en-ligne-comment-ca-marche", "sacrifice-aid-etranger", "jours-sacrifice-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "don-association-sacrifice-aid",
      title: "Kurban bağışı mı, vekâletle kurban mı?",
      description: "Dernek mi şirket mi, bağış mı sipariş mi, vergi indirimi, video: kurbanda neyin değiştiği ve ödeme yapmadan önce sorulacak sorular.",
      breadcrumb: "Bağış mı, kurban mı?",
      category: "Pratik rehber",
      h1: ["Bayramda bağış yapmak mı,", "vekâletle kurban kestirmek mi?"],
      brief: [
        "**Para bağışlamak ile kurban kesmek iki ayrı ibadettir.** Biri diğerinin yerini tutmaz.",
        "**Bir dernek de bir şirket de sizin adınıza kurban kesebilir.** Önemli olan, neyi taahhüt ettiğidir.",
        "**Vergi indirimi yaşadığınız ülkeye bağlıdır.** Fransa'da şartları taşıyan bir kuruluşa yapılan bağış vergiyi azaltabilir. Bir şirkete verilen sipariş azaltmaz.",
      ],
      sections: [
        {
          id: "fark",
          h2: "Bağış ile kurban arasındaki fark nedir?",
          blocks: [
            "**Bağışta** bir amaca destek olursunuz. Kuruluş, parayı duyurduğu amaca göre kullanır.",
            `**Vekâletle kurbanda** ise bayram günlerinde sizin yerinize bir hayvan kesmesi için birini vekil tayin edersiniz. Mısır Fetva Kurumu (Dârü'l-İftâ), bir kuruluşun bu vekâleti alabileceğini belirtir ([Dârü'l-İftâ, Fransızca](${S.mandatOrganisme.url})).`,
          ],
        },
        {
          id: "para",
          h2: "Kurban kesmek yerine parası verilir mi?",
          blocks: [
            `İbn Useymîn'e göre kurban kesmek, bedelini sadaka vermekten daha faziletlidir; çünkü Peygamberimiz ﷺ böyle yapmıştır (${fatwa(36645)}).`,
            `Hanefî mezhebine göre verilen bir cevapta, para vermek kurbanın yerini tutmaz. Bayram günlerini kaçırdıysanız bedelini fakirlere vermenize izin verilir ([Mathabah, İngilizce](${S.donHanafite.url})).`,
            "İkisini birden yapmanıza engel yoktur. Bütçeniz kısıtlıysa imamınıza danışın.",
          ],
        },
        {
          id: "vergi",
          h2: "Vergi indirimi alınabilir mi?",
          blocks: [
            `Bu, yaşadığınız ülkeye bağlıdır. **Fransa'da** bir bağış, şartları taşıyan bir kuruluşa yapılırsa vergiyi azaltabilir: kuruluş kâr amacı gütmemeli, çıkar gözetmeden yönetilmeli ve dar bir çevreye hizmet etmemelidir. Küçük değerli şeyler dışında karşılığında bir şey almamanız gerekir ([Service-Public.fr, Fransızca](${S.donImpot.url})).`,
            {
              ul: [
                "Genel olarak bağışın **%66'sı**, vergiye tabi gelirin %20'si sınırıyla.",
                "Zor durumdaki kişilere yardım eden kuruluşlara yapılan bağışın 2.000 €'ya kadar olan kısmında **%75**, üzerinde %66.",
              ],
            },
            "Her dernek bu hakkı sağlamaz. Derneğinize bu işlem için vergi indiriminde geçerli bir bağış makbuzu (Fransa'da « reçu fiscal ») verip vermediğini sorun. Fatura veya ödeme makbuzu bunun yerine geçmez.",
          ],
        },
        {
          id: "sorular",
          h2: "Ödemeden önce ne sormalı?",
          blocks: [
            "Derneğe de şirkete de aynı soruları sorun:",
            {
              table: {
                head: ["Konu", "Sorulacak soru"],
                rows: [
                  ["Vekâlet", "Kurban benim adıma mı kesiliyor? Paralar ortak toplanıyorsa bundan nasıl emin olabilirim?"],
                  ["Hayvan", "Hangi tür, kaç yaşında? Tam hayvan mı, hisse mi?"],
                  ["Tarih", "Kesim bayram günlerinde mi, hangi ülkede yapılıyor?"],
                  ["Et", "Kimlere dağıtılıyor?"],
                  ["Kanıt", "Video veya fotoğraf alacak mıyım, adım geçecek mi?"],
                  ["Fiyat", "Neler dâhil? Ek ücret var mı?"],
                  ["İptal", "Param iade edilir mi, hangi tarihe kadar?"],
                ],
              },
            },
            "Sizin için önemli konularda yazılı cevap isteyin.",
          ],
        },
        "booking",
        {
          id: "qurbaniya",
          h2: "Peki ya Qurbaniya?",
          blocks: [
            `Qurbaniya bir dernek değil, bir **şirkettir**. Madagaskar'da adınıza bir koyun kesilir, etin tamamı oradaki ailelere dağıtılır ve adınızın geçtiği video size e-postayla gönderilir. Koyun başına fiyat, her şey dâhil ${PRICE_AMOUNT} avrodur.`,
            "**Ödemeniz bağış değildir, vergi indirimi sağlamaz.** Vergi indirimi sizin için önemliyse bir derneğe bu bağış için bağış makbuzu verip vermediğini sorun.",
            `Bkz. [mezheplerin yurt dışında kurban hakkındaki görüşleri](${to("sacrifice-aid-etranger")}).`,
          ],
        },
      ],
      faq: [
        { q: "Kurban vergiden düşülür mü?", a: "Kurbanın kendisi düşülmez. Fransa'da şartları taşıyan bir kuruluşa yapılan bağış, küçük değerli şeyler dışında karşılığında bir şey almıyorsanız vergi indirimi sağlayabilir. Diğer ülkelerde kurallar farklıdır." },
        { q: "Bir dernek benim adıma kurban kesebilir mi?", a: "Evet, bu hizmeti sunuyorsa. Paralar ortak toplanıyorsa bir kurbanın sizin adınıza nasıl ayrıldığını sorun." },
        { q: "Ödeme makbuzu ile bağış makbuzu arasındaki fark nedir?", a: "Ödeme makbuzu, ödeme yaptığınızı gösterir. Vergi indiriminde geçerli bağış makbuzunu ise şartları taşıyan bir kuruluş verir." },
        { q: "Qurbaniya bir dernek mi?", a: "Hayır, bir Fransız şirketidir. Bir hizmet satın alırsınız ve ödemeniz vergi indirimi sağlamaz." },
      ],
      related: ["sacrifice-aid-etranger", "sacrifice-aid-en-ligne-comment-ca-marche", "prix-mouton-aid", "sacrifice-aid-defunt"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
  ];
}
