import * as fontkit from "fontkit";
import { Path, Svg } from "@react-pdf/renderer";

// @react-pdf ne sait pas composer l'arabe (plantage ou points des lettres mal
// placés). On dessine donc le texte nous-mêmes : fontkit, déjà utilisé par
// @react-pdf, lie les lettres et donne leur contour.

const ARABIC = /[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/;

export function hasArabic(text: string): boolean {
  return ARABIC.test(text);
}

export type LabelFont = fontkit.Font;

export function openLabelFont(data: Buffer): LabelFont {
  return fontkit.create(data).getVariation({ wght: 700 });
}

/** Découpe en suites de mots de même écriture : « Mohamed Ben علي » → 2 suites. */
function scriptRuns(text: string): string[] {
  const runs: string[] = [];
  for (const word of text.trim().split(/\s+/)) {
    const last = runs[runs.length - 1];
    if (last !== undefined && hasArabic(last) === hasArabic(word)) {
      runs[runs.length - 1] = `${last} ${word}`;
    } else {
      runs.push(word);
    }
  }
  return runs;
}

/** Texte contenant de l'arabe, sur une ligne, réduit s'il dépasse `maxWidth`. */
export function ArabicText({
  text,
  font,
  size,
  color,
  maxWidth,
}: {
  text: string;
  font: LabelFont;
  size: number;
  color: string;
  maxWidth: number;
}) {
  const space = font.layout(" ").advanceWidth;
  // Lecture de droite à gauche : la dernière suite est la plus à gauche.
  const runs = scriptRuns(text).reverse().map((run) => font.layout(run));
  const units = runs.reduce((sum, r) => sum + r.advanceWidth, space * (runs.length - 1));
  const scale = Math.min(size / font.unitsPerEm, maxWidth / units);

  const paths: string[] = [];
  let x = 0;
  for (const run of runs) {
    run.glyphs.forEach((glyph, i) => {
      const { xOffset, yOffset, xAdvance } = run.positions[i];
      paths.push(
        glyph.path
          .scale(scale, -scale)
          .translate((x + xOffset) * scale, (font.ascent - yOffset) * scale)
          .toSVG()
      );
      x += xAdvance;
    });
    x += space;
  }

  const width = units * scale;
  const height = (font.ascent - font.descent) * scale;
  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <Path d={paths.join(" ")} fill={color} />
    </Svg>
  );
}
