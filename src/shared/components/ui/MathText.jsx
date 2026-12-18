import { Fragment, useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { parseMath } from "@/shared/utils/mathText";

/**
 * Bir xil formula sahifada ko'p marta chiziladi (variantlar, natija
 * ro'yxati) — KaTeX natijasi keshlanadi.
 */
const cache = new Map();

function renderTex(tex, display) {
  const key = `${display ? "D" : "I"}${tex}`;
  if (cache.has(key)) return cache.get(key);
  let html = null;
  try {
    html = katex.renderToString(tex, {
      displayMode: display,
      throwOnError: true,
      strict: "ignore",
      output: "html",
    });
  } catch {
    html = null;
  }
  cache.set(key, html);
  return html;
}

/**
 * SAVOL / VARIANT MATNI — kasr, daraja va LaTeX formulalarni chizadi.
 *
 * Formulasiz matn o'zgarishsiz `<span>` bo'lib chiqadi. KaTeX formulani
 * o'qiy olmasa, uning asl matni ko'rsatiladi — savol hech qachon bo'sh
 * qolmaydi.
 *
 * ⚠️ `dangerouslySetInnerHTML` FAQAT KaTeX chiqishi uchun: KaTeX kirishni
 * o'zi ekranlaydi va `trust` o'chiq (sukut) — `\href`, `\url` kabi
 * buyruqlar havola yaratmaydi.
 */
export default function MathText({ text, className }) {
  const parts = useMemo(() => parseMath(text ?? ""), [text]);

  if (!parts.some((p) => p.kind !== "text")) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.kind === "text") return <Fragment key={i}>{part.value}</Fragment>;
        if (part.kind === "sup") {
          return (
            <sup key={i} className="text-[0.75em]">
              {part.value}
            </sup>
          );
        }
        const html = renderTex(part.value, !!part.display);
        return html ? (
          <span key={i} dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <Fragment key={i}>{part.value}</Fragment>
        );
      })}
    </span>
  );
}
