// Components
import MathText from "@/shared/components/ui/MathText";

// Utils
import { cn } from "@/shared/utils/cn";

/**
 * MOSLASHTIRISH / TARTIBLASH SAVOLINING JAVOB KALITI (bank ko'rinishi).
 *
 * Bankda `order` elementlari TO'G'RI TARTIBDA (`position`), `match` esa
 * har qatorda o'z jufti bilan saqlanadi — shuning uchun kalit to'g'ridan-
 * to'g'ri chiziladi. O'quvchiga ikkalasi ham aralashtirib beriladi.
 *
 * @param {object} props
 * @param {"match"|"order"} props.type
 * @param {Array<{id, text, matchText?, position?}>} props.options
 * @param {"sm"|"xs"} [props.size]
 */
const SequenceKey = ({ type, options = [], size = "sm" }) => {
  const rows = options
    .slice()
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  const text = size === "xs" ? "text-xs" : "text-sm";

  return (
    <ol className="space-y-1.5">
      {rows.map((option, i) => (
        <li
          key={option.id ?? i}
          className={cn(
            "flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50/60 px-2.5 py-1.5 text-emerald-900",
            text,
          )}
        >
          <span className="shrink-0 font-semibold text-emerald-700">{i + 1}.</span>
          <MathText text={option.text} className="min-w-0 break-words" />
          {type === "match" && (
            <>
              <span className="shrink-0 text-emerald-600">—</span>
              <MathText text={option.matchText} className="min-w-0 break-words font-medium" />
            </>
          )}
        </li>
      ))}
    </ol>
  );
};

export default SequenceKey;
