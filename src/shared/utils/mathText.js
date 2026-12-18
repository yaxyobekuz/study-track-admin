/**
 * SAVOL MATNIDAGI MATEMATIK YOZUV — BO'LAKLARGA AJRATISH.
 *
 * Bazadagi matn O'ZGARMAYDI — faqat ko'rinishi formatlanadi
 * (`shared/components/ui/MathText.jsx`). Ikki manba tanilaydi:
 *   - aniq LaTeX: `\( … \)`, `\[ … \]`, `$$ … $$` va `$ … $`;
 *   - oddiy yozuv: `3/4`, `3 1/2`, `1/x` → kasr; `x^2`, `e^(x-1)`, `2^-3`,
 *     `x²` → daraja.
 *
 * ⚠️ `$ … $` FAQAT ICHIDA FORMULA BELGISI BO'LSA (`\ ^ _ { } =`).
 * Aks holda "narxi $5, chegirma $2" kabi oddiy matn formula bo'lib
 * ketardi. AI esa formulani ko'pincha aynan `$3x+8=29$` ko'rinishida
 * yozadi — uni tashlab ketib ham bo'lmaydi.
 *
 * ⚠️ Bu fayl admin va o'quvchi panelida AYNAN BIR XIL — birida
 * o'zgartirilsa, ikkinchisiga ham ko'chiring.
 */

const SUP = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "⁻": "-",
  ⁿ: "n",
};
const SUP_CLASS = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ";

// Unicode daraja belgilari (x², 10⁻³) → LaTeX: x^{2}
const supToTex = (s) =>
  s.replace(
    new RegExp(`[${SUP_CLASS}]+`, "g"),
    (m) => `^{${[...m].map((c) => SUP[c]).join("")}}`,
  );

// Kasr qismi: son (1–3 xona, o'nli bo'lishi mumkin) yoki bitta harf, ixtiyoriy daraja bilan.
const ATOM = `(?:\\d{1,3}(?:[.,]\\d+)?|[a-zA-Z])(?:[${SUP_CLASS}]+|\\^(?:\\d+|[a-zA-Z]))?`;
// Daraja: asos (harf/son/qavs) + ^ + ko'rsatkich: ^2, ^-3, ^x, ^(x-1), ^{n+1}
const POW = `([A-Za-z0-9)\\]])\\^(\\([^()]{1,20}\\)|\\{[^{}]{1,20}\\}|-?\\d+(?:[.,]\\d+)?|-?[a-zA-Z])`;

/**
 * Aralash son "3 1/2", oddiy kasr "3/4", daraja "x^2" — birinchi topilgani.
 *
 * ⚠️ Kasr atrofida harf, "/" yoki nuqta bo'lmasligi shart: "12/05/2025"
 * sana, "km/soat" birlik va "http://…" havola kasrga aylanmaydi.
 */
const AUTO = new RegExp(
  [
    `(?<![\\w/.,])(\\d{1,3})\\s(\\d{1,3})\\/(\\d{1,3})(?![\\w/])`, // 1–3: aralash son
    `(?<![\\w/.,^])(-?${ATOM})\\/(${ATOM})(?![\\w/^])`, // 4–5: kasr
    POW, // 6–7: daraja
  ].join("|"),
  "g",
);

const atomTex = (a) => supToTex(a.replace(/\^(\w+)/, "^{$1}").replace(",", "{,}"));
const expTex = (e) => (e.startsWith("(") || e.startsWith("{") ? e.slice(1, -1) : e);

function autoParts(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(AUTO)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ kind: "text", value: text.slice(last, i) });
    if (m[1] !== undefined) {
      out.push({ kind: "tex", value: `${m[1]}\\dfrac{${m[2]}}{${m[3]}}` });
    } else if (m[4] !== undefined) {
      out.push({ kind: "tex", value: `\\dfrac{${atomTex(m[4])}}{${atomTex(m[5])}}` });
    } else {
      // Daraja: asos matnda qoladi, faqat ko'rsatkich yuqoriga ko'tariladi.
      out.push({ kind: "text", value: m[6] });
      out.push({ kind: "sup", value: expTex(m[7]) });
    }
    last = i + m[0].length;
  }
  if (last < text.length) out.push({ kind: "text", value: text.slice(last) });
  return out;
}

// 1: \( \)  2: \[ \]  3: $$ $$  4: $ $
const EXPLICIT = /\\\((.+?)\\\)|\\\[(.+?)\\\]|\$\$(.+?)\$\$|(?<![\\$\w])\$(?!\s)([^$\n]+?)(?<!\s)\$(?![\w$])/gs;
const TEX_HINT = /[\\^_{}=]/;

/**
 * @param {string} text
 * @returns {Array<{kind: "text"|"sup"|"tex", value: string, display?: boolean}>}
 */
export function parseMath(text) {
  if (!text) return [];
  const value = String(text);
  const out = [];
  let last = 0;
  for (const m of value.matchAll(EXPLICIT)) {
    if (m[4] !== undefined && !TEX_HINT.test(m[4])) continue;
    const i = m.index ?? 0;
    if (i > last) out.push(...autoParts(value.slice(last, i)));
    out.push({
      kind: "tex",
      value: m[1] ?? m[2] ?? m[3] ?? m[4],
      display: m[2] !== undefined || m[3] !== undefined,
    });
    last = i + m[0].length;
  }
  if (last < value.length) out.push(...autoParts(value.slice(last)));
  return out;
}

export const hasMath = (text) => parseMath(text).some((p) => p.kind !== "text");
