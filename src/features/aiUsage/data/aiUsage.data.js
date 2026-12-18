/** Davr tanlovi — oxirgi N kun (bugun ham kiradi). */
export const PERIODS = [
  { value: 7, label: "7 kun" },
  { value: 30, label: "30 kun" },
  { value: 90, label: "90 kun" },
];

export const DEFAULT_PERIOD = 30;

/**
 * Server `feature` yorlig'i → egaga tushunarli nom (PREFIKS bo'yicha:
 * "GradeAnalysisAI/o'quvchi" ham "Baholar tahlili" bo'ladi).
 * Ro'yxatda yo'q yorliq o'z holicha chiqadi — yangi bo'lim yashirinmaydi.
 */
export const FEATURE_LABELS = [
  { prefix: "DiagnosticAI", label: "Diagnostika" },
  { prefix: "QuestionGen", label: "Test savollari" },
  { prefix: "AcademicInsight", label: "Ta'lim tahlili" },
  { prefix: "GradeAnalysisAI", label: "Baholar tahlili" },
  { prefix: "GroupSignal", label: "Guruh signallari" },
  { prefix: "AIAssistant", label: "AI yordamchi" },
];

export const featureLabel = (feature) => {
  const match = FEATURE_LABELS.find((f) => String(feature || "").startsWith(f.prefix));
  if (!match) return feature || "—";
  const suffix = String(feature).slice(match.prefix.length).replace(/^\//, "");
  return suffix ? `${match.label} (${suffix})` : match.label;
};

export const PROVIDER_LABELS = {
  primary: "Asosiy",
  fallback: "Zaxira",
};
