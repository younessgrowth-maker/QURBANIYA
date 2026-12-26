import { AID_HIJRI_YEAR, AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";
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
      { title: "Kanıt olarak video", text: "Her kurbanı ayrı ayrı videoya alır ve WhatsApp ile göndeririz. Hedefimiz bayramın ilk günü, en geç onu izleyen üç gün içindedir." },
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
    blogDescription: "Arefe günü ve Kurban Bayramı hakkında kısa ve kaynaklı bilgiler.",
  };
}

export function guides(): Guide[] {
  const d = eidDates("tr-TR");
  return [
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
  ];
}
