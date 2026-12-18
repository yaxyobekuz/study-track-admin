// Data
import { BLUEPRINT_LEVELS, BLUEPRINT_SKILLS } from "../data/diagnostics.data";

/** Taqsimot qatoridagi savollar soni — reading/writing ham kiradi (ular ham vaqt oladi). */
export const rowTotal = (row) =>
  [...BLUEPRINT_LEVELS, ...BLUEPRINT_SKILLS].reduce(
    (n, column) => n + (+row[column.key] || 0),
    0,
  );

/**
 * Rejaning holati — UCH daraja.
 *
 * ⚠️ `canBuild` YETARLI EMAS. Server bankda savol yetmasligini xato emas,
 * ogohlantirish deb hisoblaydi (`canBuild: true`), ilgari esa karta shu
 * holatda ham yashil "Tayyor — hammasi joyida" deb turardi, yonida esa
 * "Yetmaydi: 15" — bir-biriga zid ikki xabar. Endi:
 *   · ready   — hamma savol topiladi;
 *   · partial — test yaratiladi, lekin so'ralganidan kam savol bilan;
 *   · blocked — tuzatish kerak yoki BIRORTA savol topilmaydi.
 */
export const planState = (plan) => {
  if (!plan) return "blocked";
  const { totals = {} } = plan;
  const obtainable = (totals.fromBank ?? 0) + (totals.needsAi ?? 0);
  if (!plan.canBuild || obtainable === 0) return "blocked";
  if ((totals.shortfall ?? 0) > 0) return "partial";
  return "ready";
};
