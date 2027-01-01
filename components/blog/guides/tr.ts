import { HERD_IMAGE } from "@/components/blog/GuidePage";
import { AID_HIJRI_YEAR, AID_YEAR, PRICE_AMOUNT, VIDEO_GUARANTEE_DAYS } from "@/lib/constants";
import { eidDates, SRC, SUNSETS, UPDATED } from "./shared";
import type { Guide, Landing } from "./types";

const ABROAD =
  "Kurbanın başka bir ülkede kesilmesi konusunda ise âlimlerin görüşleri farklıdır: kimileri, özellikle ihtiyacın daha fazla olduğu yerlerde bunu kabul eder, kimileri yaşanılan yerde kesilmesini tavsiye eder. Tereddüt ederseniz imamınıza danışın.";

export function landing(): Landing {
  const d = eidDates("tr-TR");
  return {
    title: `Fransa'dan vekâletle kurban: Kurban Bayramı ${AID_YEAR}`,
    description: `Kurban Bayramı ${AID_YEAR} için kurbanınız Madagaskar'da adınıza kesilir: her şey dahil ${PRICE_AMOUNT} €, adınıza özel video, et ihtiyaç sahibi ailelere.`,
    h1: [`Kurban Bayramı ${AID_YEAR}:`, "kurbanınız adınıza kesilsin"],
    intro: `Fransa'da yaşıyor ve kurbanınızı kendiniz kesemiyor musunuz? Kurbanınızı Madagaskar'da sizin adınıza kestiriyoruz. Size adınıza özel bir video gönderiyoruz, et ihtiyaç sahibi ailelere dağıtılıyor. Bayramın **${d.eidLong}** günü olması bekleniyor; Fransa için tarih henüz kesinleşmedi.`,
    points: [
      { title: "Adınıza kesilen kurban", text: "Kurbanı, ehil bir hoca sünnete uygun olarak keser ve bize verdiğiniz adı söyler." },
      { title: "Kanıt olarak video", text: "Her kurbanı ayrı ayrı videoya alır ve e-posta ile göndeririz. Hedefimiz bayramın ilk günü, en geç onu izleyen üç gün içindedir." },
      { title: "Et ihtiyaç sahibi ailelere", text: "Etin tamamı Madagaskar'da dağıtılır. Size et gönderilmez." },
      { title: `Tek fiyat: ${PRICE_AMOUNT} €`, text: "Koyun, kesim, video ve dağıtım dahildir. Ödeme Stripe üzerinden kartla yapılır." },
    ],
    faqTitle: "Sıkça sorulan sorular",
    faq: [
      { q: `Kurban Bayramı ${AID_YEAR} ne zaman?`, a: `${d.eidLong} günü bekleniyor (10 Zilhicce ${AID_HIJRI_YEAR}). Fransa'da tarih yaklaşık on gün önce kesinleşir ve bir gün değişebilir.` },
      { q: "Kurbanımı başkasına kestirebilir miyim?", a: `Evet, dört Sünni mezhebe göre vekâlet vermek caizdir. ${ABROAD}` },
      { q: "Siparişimi iptal edebilir miyim?", a: "Evet. Kurban kesilmediği sürece ödediğiniz tutarın tamamını iade ederiz." },
      { q: "Sipariş sayfası Türkçe mi?", a: "Henüz değil. Sipariş sayfası ve e-postalarımız Fransızcadır." },
    ],
    blogTitle: "Kurban Bayramı rehberi",
    blogDescription: "Ramazan ve Kurban Bayramı tarihleri, Fransa'da kurbanlık fiyatları, arefe günü ve vekâletle kurban. Kısa ve kaynaklı yazılar.",
  };
}

export function guides(): Guide[] {
  const d = eidDates("tr-TR");
  const countdown = d.daysLeft > 1 ? [`Bayrama **${d.daysLeft} gün** kaldı.`] : [];
  return [
    {
      slug: "date-aid-al-adha",
      title: `Kurban Bayramı ${AID_YEAR} ne zaman? ${d.eid}`,
      description: `Kurban Bayramı ${AID_YEAR} Fransa'da ${d.eidLong} günü bekleniyor. Arefe günü, kurban kesim günleri, bayrama kalan gün ve gelecek yılların tarihleri.`,
      breadcrumb: "Kurban Bayramı tarihi",
      category: "Tarihler",
      h1: [`Kurban Bayramı ${AID_YEAR}: beklenen tarih`, d.eidLong],
      brief: [
        `**Kurban Bayramı: ${d.eid}.** Tarih henüz kesinleşmedi, ${d.alt} ihtimali de var.`,
        `**Arefe: ${d.arafah}**, bayramdan bir gün önce.`,
        ...countdown,
      ],
      sections: [
        {
          id: "takvim",
          h2: `Kurban Bayramı ${AID_YEAR} takvimi`,
          blocks: [
            {
              table: {
                head: ["Beklenen tarih", `Gün (hicrî ${AID_HIJRI_YEAR})`],
                rows: [
                  [d.day(-9), "1 Zilhicce, ayın başı"],
                  [d.arafah, "9 Zilhicce, arefe günü"],
                  [d.eid, "10 Zilhicce, Kurban Bayramı: önce namaz, sonra kurban"],
                  [d.day(1), "11 Zilhicce, teşrik günlerinin 1. günü"],
                  [d.day(2), "12 Zilhicce, teşrik günlerinin 2. günü"],
                  [d.day(3), "13 Zilhicce, teşrik günlerinin 3. günü"],
                ],
              },
            },
            "Hanefî, Mâlikî ve Hanbelî mezheplerinde kurban en geç 12 Zilhicce günü kesilir. Şâfiî mezhebinde süre bir gün daha uzundur: son gün 13 Zilhicce'dir.",
          ],
        },
        {
          id: "kesin",
          h2: "Tarih kesinleşti mi?",
          blocks: [
            `Henüz değil. Bu tarih, önceden hesaplanan resmî Suudi takvimine dayanıyor ([Ümmü'l-Kura takvimi, Utrecht Üniversitesi](${SRC.ummAlQura})). Kesin tarih, Zilhicce ayının ne zaman başladığına bağlıdır. Ay bir gün geç başlarsa bayram da bir gün kayar: ${d.alt}.`,
            `Fransa İslam Konseyi (CFCM), bu bayram için bugüne kadar Suudi Arabistan'ın duyurusuna uydu ([Oumma, Fransızca](${SRC.cfcm})). Paris Büyük Camii, 27 Mayıs 2026'da kutlanan bayramın tarihini 18 Mayıs'ta duyurdu ([ObservAlgérie, Fransızca](${SRC.gmp2026})).`,
          ],
        },
        "booking",
        {
          id: "gelecek",
          h2: "Gelecek yıllarda Kurban Bayramı ne zaman?",
          blocks: [
            { table: { head: ["Yıl", "Tarih"], rows: [["2026", "27 Mayıs Çarşamba (kutlandı)"], ["2027", "16 Mayıs Pazar (bekleniyor)"], ["2028", "5 Mayıs Cuma (bekleniyor)"], ["2029", "24 Nisan Salı (bekleniyor)"], ["2030", "13 Nisan Cumartesi (bekleniyor)"]] } },
            `Beklenen tarihler [Ümmü'l-Kura takvimine](${SRC.ummAlQura}) göredir ve bir gün değişebilir.`,
          ],
        },
      ],
      faq: [
        { q: `Fransa'da Kurban Bayramı ${AID_YEAR} ne zaman?`, a: `${d.eidLong} günü bekleniyor. ${d.alt} ihtimali de var. Tarih yaklaşık on gün önce kesinleşir.` },
        { q: "Kurban Bayramı'nın tarihi neden her yıl değişiyor?", a: "Bayram 10 Zilhicce'ye denk gelir. Hicrî takvim aya göre işler ve güneş yılından 10 ila 12 gün kısadır. Bu yüzden bayram her yıl daha erkene gelir." },
        { q: "Kurban Bayramı Fransa'da resmî tatil mi?", a: `Hayır. Ancak ${AID_YEAR} yılında bayram Hristiyanların Pentekost (Pentecôte) pazarına denk geliyor. Ertesi gün, yani ${d.alt}, Fransa'da resmî tatildir.` },
        { q: "Bayram namazı saat kaçta?", a: "Sabah, güneş doğduktan sonra ve öğleden önce kılınır. Saati her cami kendisi belirler; birkaç gün önceden caminize sorun. Kurban namazdan sonra kesilir." },
      ],
      publishedIso: "2026-03-15",
      updatedIso: UPDATED,
    },
    {
      slug: "jour-arafat",
      title: `Arefe günü ${AID_YEAR} ne zaman? ${d.arafah}`,
      description: `Kurban Bayramı arefesi ${AID_YEAR}: ${d.arafahLong}. Arefe orucu, Fransa'da gün batımı saatleri, dualar ve tarih değişirse ne yapmalı.`,
      breadcrumb: "Arefe günü",
      category: "Dinî rehber",
      h1: [`Arefe günü ${AID_YEAR}:`, d.arafahLong],
      brief: [
        `**Arefe: ${d.arafah}**, Kurban Bayramı'ndan bir gün önce. Fransa için tarih henüz kesinleşmedi.`,
        "**Oruç tavsiye edilir**: hacda olmayanlar için, imsaktan gün batımına kadar.",
        "**Sonrasında oruç tutulmaz**: ne bayramın ilk günü ne de sonraki üç gün.",
      ],
      sections: [
        {
          id: "tarih",
          h2: "Oruç için hangi tarihe uymalı?",
          blocks: [
            `Arefe günü 9 Zilhicce'dir; hacılar o gün Mekke yakınındaki Arafat'ta toplanır. Suudi takvimine göre bayram ${d.eid}, arefe ise ${d.arafah} günüdür ([Ümmü'l-Kura takvimi, Utrecht Üniversitesi](${SRC.ummAlQura})). Türkiye için yayımlanan tarihler de aynıdır ([Dünya](https://www.dunya.com/gundem/2027-kurban-bayrami-ne-zaman-hangi-gune-denk-geliyor-haberi-835519)).`,
            "Fransa'da tarih yaklaşık on gün önce duyurulur. Orucunuzu planlamadan önce caminize sorun.",
          ],
        },
        {
          id: "oruc",
          h2: "Arefe orucu",
          blocks: [
            { quote: "Peygamberimiz ﷺ, arefe günü tutulan orucun geçmiş yılın ve gelecek yılın günahlarına kefaret olmasını Allah'tan umduğunu bildirmiştir.", source: "Müslim (no. 1162), Ebû Katâde'den" },
            "Kuralları her oruç gibidir: imsaktan (Fecir) gün batımına (Akşam) kadar yemek, içmek ve cinsel ilişki yoktur. 15 Mayıs'ta Fransa'da gün batımı, birkaç dakikalık farkla:",
            { table: { head: ["Şehir", "Gün batımı"], rows: Object.entries(SUNSETS) } },
            "İmsak vakti hesaplama yöntemine göre değişir. Caminizin takvimine uyun.",
          ],
        },
        {
          id: "dua",
          h2: "O gün ne söylenir, ne yapılır?",
          blocks: [
            { quote: "Duaların en hayırlısı arefe günü yapılan duadır. Hadis ardından şu sözleri aktarır: Lâ ilâhe illallâhu vahdehû lâ şerîke leh, lehü'l-mülkü ve lehü'l-hamdü ve hüve alâ külli şey'in kadîr.", source: "Tirmizî (no. 3585)" },
            { ul: ["Özellikle günün sonuna doğru kendiniz ve yakınlarınız için dua edin.", "Tövbe edin, Kur'an okuyun, sadaka verin.", "Hastalık, yolculuk, âdet veya emzirme nedeniyle oruç tutamıyorsanız bunların hepsini yine yapabilirsiniz."] },
          ],
        },
        "booking",
      ],
      faq: [
        { q: `${AID_YEAR} yılında arefe orucu hangi gün tutulur?`, a: `Bayram ${d.eid} olarak kesinleşirse ${d.arafahLong} günü tutulur. Arefe her zaman bayramdan bir gün öncedir: bayram bir gün kayarsa oruç da kayar.` },
        { q: "Arefe orucu farz mı?", a: "Hayır. Hacda olmayanlara kuvvetle tavsiye edilir. Tutmamak günah değildir." },
        { q: "Arefe cumartesiye denk gelirse oruç tutulur mu?", a: "Âlimlerin çoğuna göre evet: oruç cumartesi için değil, arefe için tutulur. Bazıları bir gün öncesini eklemeyi tavsiye eder. Tereddüt ederseniz imamınıza danışın." },
        { q: "Önceki günlerde de oruç tutmak gerekir mi?", a: "Hayır. Zilhicce'nin ilk günlerinde oruç tutmak tavsiye edilir, ama yalnızca arefe günü de tutabilirsiniz." },
      ],
      publishedIso: "2026-05-24",
      updatedIso: UPDATED,
    },
    {
      slug: "tabaski",
      title: `Tabaski ${AID_YEAR} ne zaman? ${d.eid} bekleniyor`,
      description: `Tabaski ${AID_YEAR}, ${d.eidLong} günü bekleniyor. Tarih Fransa, Senegal ve Fildişi Sahili arasında neden değişir, Fransa'dan kurban nasıl kesilir?`,
      breadcrumb: "Tabaski",
      category: "Tarihler",
      h1: [`Tabaski ${AID_YEAR}: beklenen tarih`, d.eidLong],
      brief: [
        `**Tabaski: ${d.eid}.** Tarih henüz kesinleşmedi, ${d.alt} ihtimali de var.`,
        `**Arefe: ${d.arafah}**, bir gün önce.`,
        "Fransa ile memleketiniz arasında bir günlük fark olabilir.",
      ],
      sections: [
        {
          id: "ulkeler",
          h2: "Tarih neden ülkeden ülkeye değişiyor?",
          blocks: [
            "Tabaski, Kurban Bayramı'nın Batı Afrika'daki adıdır ve 10 Zilhicce'de kutlanır. Bazı ülkeler Suudi Arabistan'ın duyurusuna uyar, bazıları hilalin kendi ülkesinde görülmesini bekler. 2026'da durum şöyleydi:",
            {
              table: {
                head: ["Ülke", "Tabaski 2026"],
                rows: [
                  ["Fransa", `27 Mayıs ([Paris Büyük Camii, Fransızca](${SRC.gmp2026}))`],
                  ["Fildişi Sahili", `27 Mayıs ([Fraternité Matin, Fransızca](${SRC.coteIvoire}))`],
                  ["Senegal", `Ulusal komisyona göre 28 Mayıs ([Le Soleil, Fransızca](${SRC.senegal28})), Müslümanlar Koordinasyonu'na göre 27 Mayıs ([Seneweb, Fransızca](${SRC.senegal27}))`],
                ],
              },
            },
            `${AID_YEAR} yılında her ülke kendi tarihini yaklaşık on gün önce kesinleştirecek.`,
          ],
        },
        {
          id: "fransa",
          h2: "Tabaski'yi Fransa'da kutlamak",
          blocks: [
            "Memleketinize gitmiyorsanız üç seçeneğiniz var:",
            {
              ul: [
                "**Bir yakınınıza para gönderin.** Koyunu o alır ve sizin adınıza keser. Eti aileniz yer.",
                "**Fransa'da onaylı bir kesimhaneye başvurun.** Et sizde kalır. Evde kurban kesmek yasaktır.",
                `**Bir kurban hizmetinden yararlanın.** Qurbaniya'da kurban Madagaskar'da adınıza kesilir, et orada dağıtılır. Adınıza özel video size gönderilir. Fiyat ${PRICE_AMOUNT} €.`,
              ],
            },
          ],
        },
        "booking",
      ],
      faq: [
        { q: `Tabaski ${AID_YEAR} ne zaman?`, a: `${d.eidLong} günü bekleniyor; hilale göre değişebilir. ${d.alt} ihtimali de var.` },
        { q: "Tabaski ile Kurban Bayramı aynı mı?", a: "Evet. Tabaski, Batı Afrika'da, örneğin Senegal, Mali, Fildişi Sahili ve Gine'de yaygın olan addır." },
        { q: "Qurbaniya Senegal'de veya Mali'de kurban kesiyor mu?", a: "Hayır. Kurbanlarımız Madagaskar'da kesilir ve et oradaki ihtiyaç sahibi ailelere verilir." },
        { q: "Kurbanımı başkasına kestirebilir miyim?", a: `Evet, dört Sünni mezhep buna izin verir. ${ABROAD}` },
      ],
      publishedIso: "2026-05-11",
      updatedIso: UPDATED,
    },
    {
      slug: "prix-mouton-aid",
      title: `Fransa'da kurbanlık koyun fiyatları ${AID_YEAR}`,
      description: `Fransa'da kurbanlık koyun ne kadar? 2026 bayramında bütün hayvan 250-400 € arasındaydı. Kilo fiyatları ve karşılaştırmadan önce bakılacak noktalar.`,
      breadcrumb: "Fransa'da koyun fiyatları",
      category: "Fiyatlar",
      h1: ["Fransa'da koyun fiyatları:", `Kurban Bayramı ${AID_YEAR} için ne kadar ayırmalı?`],
      brief: [
        "**Fransa'da bütün bir hayvan: 250-400 €.** Bulduğumuz 2026 bayramı fiyatlarına göre.",
        "**Kilosu: 9,80 €** (kesimhanede karkas, Kasım 2026); kasapta 16 € (Mayıs 2026).",
        `**Madagaskar'da vekâletle kurban: ${PRICE_AMOUNT} €**, Qurbaniya ile. Et orada dağıtılır.`,
      ],
      sections: [
        {
          id: "fiyatlar",
          h2: "2026 Kurban Bayramı fiyatları",
          blocks: [
            "Resmî bir fiyat yoktur. Aşağıdakiler, Fransa'daki satıcıların ilan ettiği veya söylediği fiyatlardır:",
            {
              table: {
                head: ["Hayvan", "Satıcı", "Fiyat"],
                rows: [
                  ["Bütün kuzu", `Kasap, Clermont-Ferrand ([France 3, Fransızca](${SRC.france3}))`, "250 €"],
                  ["Bütün koyun", `Kasap, Clermont-Ferrand ([France 3, Fransızca](${SRC.france3}))`, "350 €"],
                  ["Bütün kuzu, yaklaşık 25 kg", `Kasap, Gerzat ([France 3, Fransızca](${SRC.france3}))`, "yaklaşık 400 €"],
                  ["Kurbanlık kuzu", `Helal kesimhane, internetten ([Abattoir-halal.com, Fransızca](${SRC.abattoir}))`, "360-390 €"],
                  ["Kurbanlık kuzu", `Çiftlik, Mitry-Mory ([La ferme des 3 frères, Fransızca](${SRC.ferme}))`, "360-400 €"],
                ],
              },
            },
            "Bu fiyatlar bir fikir verir, ülke ortalaması değildir. Ağırlık, kesim ve parçalama her zaman belirtilmez: karşılaştırmadan önce sorun.",
          ],
        },
        {
          id: "canli",
          h2: "Canlı koyun almak",
          blocks: [
            `Karkas, canlı ağırlığın yaklaşık %45-50'sidir. 45 kg'lık bir kuzudan 20-22 kg karkas çıkar. Bunun değeri, Kasım 2026 kesimhane fiyatıyla yaklaşık 195-220 € eder ([Interbev, Fransızca](${SRC.interbev})). Satıcının kârı, nakliye ve kesim buna eklenir.`,
            `Fransa'da evde kurban kesemezsiniz. Onaylı kesimhane dışında kesimin cezası 6 aya kadar hapis ve 15.000 € para cezasıdır ([Mayenne Valiliği, Fransızca](${SRC.mayenne})). Bakanlık, bayram için onaylanan geçici kesimhanelerin listesini yayımlar ([Tarım Bakanlığı, Fransızca](${SRC.ministere})).`,
          ],
        },
        "booking",
        {
          id: "karsilastirma",
          h2: "Seçmeden önce neler sorulmalı?",
          blocks: [
            {
              ul: [
                "**Helal kasap**: hayvan sizin adınıza mı kesiliyor, hangi gün, parçalama fiyata dahil mi?",
                "**Çiftlik veya kesimhane**: onaylı mı, eti ne zaman alacaksınız, fiyata neler dahil?",
                "**Yurt dışında kurban**: size hangi kanıt verilecek, et kime gidecek? Size et gelmez.",
              ],
            },
          ],
        },
      ],
      faq: [
        { q: `Kurban Bayramı ${AID_YEAR} için bir koyun ne kadar olacak?`, a: `Ocak 2027'de bulduğumuz ilk iki satıcı hayvan başına 280 ila 420 € istiyor; kesim ücreti bazen ayrıca ekleniyor. Diğer bir gösterge kesimhane fiyatı: Kasım 2026'da kilosu 9,80 €, bir yıl öncesine göre %7 daha yüksek.` },
        { q: "Vekâletle kurban neden daha ucuz?", a: `Hayvan Madagaskar'da yetiştirilir ve kesilir, et orada dağıtılır. Fiyat ${PRICE_AMOUNT} €; koyun, kesim, video ve dağıtım buna dahildir.` },
        { q: "Fransa'da evde kurban kesebilir miyim?", a: "Hayır. Onaylı bir kesimhaneye gitmeniz gerekir." },
      ],
      publishedIso: "2026-03-05",
      updatedIso: UPDATED,
    },
    {
      slug: "sacrifice-aid-en-ligne-comment-ca-marche",
      title: "Online kurban: vekâletle kurban nasıl kesilir?",
      description: `Kurbanınızı internetten, vekâletle kestirmek: adımlar, kanıt olarak video, fiyat (${PRICE_AMOUNT} €), iptal koşulları ve âlimlerin görüşleri.`,
      breadcrumb: "Online kurban",
      category: "Pratik rehber",
      h1: ["Online kurban:", "nasıl işliyor?"],
      brief: [
        "İnternetten sipariş verir, kurbanın kimin adına kesileceğini yazarsınız.",
        "Kurbanı Madagaskar'da bir hoca keser, et ihtiyaç sahibi ailelere dağıtılır.",
        `Adınıza özel video e-posta ile size gönderilir. Fiyat: **her şey dahil ${PRICE_AMOUNT} €**.`,
      ],
      sections: [
        {
          id: "adimlar",
          h2: "Dört adımda",
          blocks: [
            {
              ul: [
                "**Sipariş verirsiniz.** Kurbanın kimin adına kesileceğini yazar, kartla ödersiniz. Sipariş sayfası Fransızcadır.",
                "**Koyununuzu ayırırız.** Kurbanlık şartlarını taşıyan bir koyun seçeriz.",
                "**Kurban kesilir.** Bayram namazından sonra ehil bir hoca, verdiğiniz adı söyleyerek keser.",
                "**Videonuzu alırsınız.** E-posta ile göndeririz. Hedefimiz bayramın ilk günü, en geç onu izleyen üç gün içindedir.",
              ],
            },
          ],
        },
        {
          id: "kontrol",
          h2: "Ödeme yapmadan önce sorulacak 7 soru",
          blocks: [
            "Bu soruları her hizmete, bize de sorun. Belirsiz bir cevap, ödeme yapmamak için iyi bir nedendir.",
            {
              ul: [
                "**Paranızı kim alıyor?** Şirketin adını bulun ve resmî kayıttan kontrol edin. Biz bir Fransız şirketiyiz.",
                "**Kurban hangi ülkede kesiliyor?** Ülke, ödemeden önce yazılı olmalıdır. Bizde kesim Madagaskar'da yapılır.",
                "**Hayvan kaç yaşında?** En küçük yaş, bağlı olduğunuz mezhebe göre değişir. Koyunlarımızın hepsi bir yaşından büyüktür.",
                "**Kesim sizin adınıza filme alınıyor mu?** Toplu bir video sizin koyununuzu göstermez. Biz her kesimi ayrı çekeriz.",
                "**Video fiyata dâhil mi?** Bazı hizmetler ayrıca ücret alır. Bizde fiyata dâhildir.",
                "**İptal ederseniz ne olur?** Yazılı kuralı arayın. Bizde kurban kesilmediği sürece ödediğiniz tutarın tamamı iade edilir.",
                `**Video gelmezse ne olur?** Son bir tarih isteyin. Bizde bayramdan ${VIDEO_GUARANTEE_DAYS} gün sonra hâlâ video yoksa tutarın tamamı iade edilir.`,
              ],
            },
          ],
        },
        {
          id: "gecerli",
          h2: "Vekâletle kurban geçerli mi?",
          blocks: [
            "Evet, dört Sünni mezhep kurbanı başkasına kestirmeye (vekâlet) izin verir. Peygamberimiz ﷺ Veda Haccı'nda kesmeye başladığı kurbanların kalanını Hz. Ali'ye kestirmiştir.",
            ABROAD,
          ],
        },
        "booking",
        {
          id: "sartlar",
          h2: "Kurbanın şartları",
          blocks: [
            {
              ul: [
                "Hayvan gerekli yaştadır ve görünür bir kusuru yoktur.",
                "Kurban, bayram namazından sonra ve izin verilen günlerde kesilir.",
                "Kesim sırasında Allah'ın adı anılır.",
              ],
            },
          ],
        },
      ],
      faq: [
        { q: "Başkası için sipariş verebilir miyim?", a: "Evet. Sipariş verirken adı siz seçersiniz, kurban o kişinin adına kesilir." },
        { q: "Siparişimi iptal edebilir miyim?", a: "Evet. Kurban kesilmediği sürece ödediğiniz tutarın tamamını iade ederiz." },
        { q: "Bana et gönderiliyor mu?", a: "Hayır. Etin tamamı Madagaskar'daki ihtiyaç sahibi ailelere dağıtılır." },
        { q: "Videodaki koyun neden keçiye benziyor?", a: "Madagaskar'ın yerli koyunları çok kısa tüylü ve yünsüzdür, bu yüzden keçiye benzeyebilir. Ama koyundurlar." },
      ],
      publishedIso: "2026-03-10",
      image: {
        ...HERD_IMAGE,
        alt: "Madagaskar'da kısa tüylü, kahverengi, siyah ve beyaz koyunlardan oluşan sürü",
        caption: "2026 Kurban Bayramı öncesi Madagaskar'daki koyunlarımız. Kısa tüylüdürler, yünleri yoktur.",
      },
      updatedIso: "2027-01-01",
    },
  ];
}
