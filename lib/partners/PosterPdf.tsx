import { Document, Font, Image as PdfImage, Page, Path, StyleSheet, Svg, Text, View } from "@react-pdf/renderer";
import qrcode from "qrcode-generator";
import { AID_DATE_CONFIRMED, AID_DATE_LONG, AID_YEAR, BOOKING_START_LABEL, PRICE_AMOUNT } from "@/lib/constants";

// Affiche A4 à remettre à un partenaire (mosquée, association, commerce).
// Prix et dates viennent de lib/constants : rien à refaire d'une année à l'autre.

const GREEN = "#1B4332";
const GOLD = "#E0B04A";
const INK = "#1A1A18";

export type PosterAssets = { playfair: string; inter: string; interBold: string; photo: string };

let registered = false;
function registerFonts(a: PosterAssets) {
  if (registered) return;
  Font.register({ family: "Playfair", src: a.playfair });
  Font.register({ family: "Inter", src: a.inter });
  Font.register({ family: "InterBold", src: a.interBold });
  Font.registerHyphenationCallback((word) => [word]); // pas de césure sur une affiche
  registered = true;
}

/** QR code dessiné en vectoriel, avec sa marge blanche de 4 modules. */
function Qr({ url, size }: { url: string; size: number }) {
  const qr = qrcode(0, "M");
  qr.addData(url);
  qr.make();
  const n = qr.getModuleCount();
  let d = "";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`;
  }
  return (
    <Svg viewBox={`0 0 ${n + 8} ${n + 8}`} style={{ width: size, height: size, backgroundColor: "#FFFFFF" }}>
      <Path d={d} fill="#000000" />
    </Svg>
  );
}

const s = StyleSheet.create({
  page: { fontFamily: "Inter", color: INK },
  h: { fontFamily: "Playfair", lineHeight: 1.08 },
  legal: { fontSize: 9, lineHeight: 1.45 },
});

const PRICE = `${PRICE_AMOUNT} € tout compris`;
const MEAT = "Toute la viande est donnée à des familles sur place : vous ne la recevez pas.";
const CONDITIONS = "Un mouton d'un an ou plus. Remboursé si vous annulez avant le sacrifice.";
const LEGAL =
  "Qurbaniya est une entreprise, pas une association : pas de reçu fiscal. Le lieu où cette affiche est posée ne garantit pas nos services. Ne pas jeter sur la voie publique.";
const DATES = `Réservations à partir du ${BOOKING_START_LABEL}. ${
  AID_DATE_CONFIRMED ? `Aïd le ${AID_DATE_LONG}.` : `Aïd prévu le ${AID_DATE_LONG}, date à confirmer.`
}`;

/** Prix, QR code et conditions : identiques sur les trois versions. */
function Action({ url, title, accent }: { url: string; title: string; accent: string }) {
  return (
    <View style={{ marginTop: "auto" }}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Qr url={url} size={158} />
        <View style={{ flex: 1, marginLeft: 22 }}>
          <Text style={{ fontFamily: "Playfair", fontSize: 32, lineHeight: 1.1, color: title }}>{PRICE}</Text>
          <Text style={{ fontFamily: "InterBold", fontSize: 17, lineHeight: 1.3, color: accent, marginTop: 8 }}>
            Scannez, ou allez sur qurbaniya.fr
          </Text>
          <Text style={{ fontSize: 13, lineHeight: 1.45, marginTop: 6 }}>{CONDITIONS}</Text>
          <Text style={{ fontSize: 13, lineHeight: 1.45 }}>{DATES}</Text>
        </View>
      </View>
      <Text style={[s.legal, { marginTop: 14 }]}>{LEGAL}</Text>
    </View>
  );
}

/** Version 1 : l'étiquette du mouton. */
function TagPoster({ url }: { url: string }) {
  return (
    <Page size="A4" style={[s.page, { backgroundColor: GOLD, padding: 40 }]}>
      <Text style={[s.h, { fontSize: 52, color: GREEN }]}>Sacrifice de l&apos;Aïd : un mouton, un numéro, votre nom.</Text>
      <View style={{ marginTop: 22, height: 226, backgroundColor: "#FFFFFF", borderRadius: 26, paddingHorizontal: 34, paddingTop: 26 }}>
        <View style={{ position: "absolute", top: 22, right: 26, width: 34, height: 34, borderRadius: 17, backgroundColor: GOLD }} />
        <Text style={{ fontSize: 16 }}>Exemple d&apos;étiquette : mouton n°</Text>
        <Text style={[s.h, { fontSize: 78, lineHeight: 1, color: GREEN, marginTop: -4 }]}>127</Text>
        <Text style={{ fontSize: 16, marginTop: 24 }}>Sacrifice au nom de</Text>
        <View style={{ borderBottomWidth: 2, borderBottomColor: GREEN, marginTop: 34 }} />
      </View>
      <Text style={{ fontSize: 17, lineHeight: 1.45, marginTop: 18 }}>
        Le sacrifice est accompli à Madagascar, au nom que vous donnez. Vous recevez la vidéo par email. {MEAT}
      </Text>
      <Action url={url} title={GREEN} accent={GREEN} />
    </Page>
  );
}

/** Version 2 : le troupeau. */
function HerdPoster({ url, photo }: { url: string; photo: string }) {
  return (
    <Page size="A4" style={[s.page, { backgroundColor: GREEN, color: "#FFFFFF" }]}>
      <PdfImage src={photo} style={{ width: "100%", height: 335, objectFit: "cover" }} />
      <View style={{ padding: 40, paddingTop: 26, flex: 1 }}>
        <Text style={[s.h, { fontSize: 43 }]}>Votre sacrifice de l&apos;Aïd à Madagascar, à votre nom</Text>
        <Text style={{ fontSize: 17, lineHeight: 1.45, marginTop: 20 }}>
          Vous commandez en ligne et vous recevez la vidéo par email. {MEAT}
        </Text>
        <Action url={url} title="#FFFFFF" accent={GOLD} />
      </View>
    </Page>
  );
}

const STEPS: [string, string][] = [
  ["Vous commandez en ligne", "Vous donnez le nom à prononcer : le vôtre ou celui d'un proche."],
  ["Votre mouton reçoit un numéro", "Il reste lié à votre commande et à ce nom."],
  ["Pendant l'Aïd, le cheikh prononce ce nom", `Le sacrifice est accompli à Madagascar. ${MEAT}`],
  ["Vous recevez la vidéo par email", "Le numéro et le nom permettent de la reconnaître."],
];

/** Version 3 : les étapes. */
function StepsPoster({ url }: { url: string }) {
  return (
    <Page size="A4" style={[s.page, { backgroundColor: "#FFFFFF" }]}>
      <View style={{ backgroundColor: GREEN, padding: 40, paddingBottom: 30 }}>
        <Text style={[s.h, { fontSize: 47, color: "#FFFFFF" }]}>Sacrifice de l&apos;Aïd à Madagascar : comment ça se passe ?</Text>
      </View>
      <View style={{ paddingHorizontal: 40, paddingTop: 28, flex: 1, paddingBottom: 36 }}>
        {STEPS.map(([title, text], i) => (
          <View key={title} style={{ flexDirection: "row", paddingBottom: i < STEPS.length - 1 ? 22 : 0 }}>
            {i < STEPS.length - 1 && (
              <View style={{ position: "absolute", left: 20, top: 30, bottom: 0, width: 3, backgroundColor: GOLD }} />
            )}
            <View style={{ width: 43, height: 43, borderRadius: 22, backgroundColor: GOLD, alignItems: "center", justifyContent: "center" }}>
              <Text style={{ fontSize: 20, fontFamily: "InterBold", color: GREEN }}>{i + 1}</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 18 }}>
              <Text style={{ fontSize: 20, fontFamily: "InterBold", color: GREEN }}>{title}</Text>
              <Text style={{ fontSize: 15, lineHeight: 1.45, marginTop: 3 }}>{text}</Text>
            </View>
          </View>
        ))}
        <Action url={url} title={GREEN} accent={GREEN} />
      </View>
    </Page>
  );
}

export type PosterVariant = 1 | 2 | 3;

export default function PosterPdf({ url, assets, variant = 1 }: { url: string; assets: PosterAssets; variant?: PosterVariant }) {
  registerFonts(assets);
  return (
    <Document title={`Affiche Qurbaniya, Aïd ${AID_YEAR}`} author="Qurbaniya" language="fr">
      {variant === 1 ? <TagPoster url={url} /> : variant === 2 ? <HerdPoster url={url} photo={assets.photo} /> : <StepsPoster url={url} />}
    </Document>
  );
}
