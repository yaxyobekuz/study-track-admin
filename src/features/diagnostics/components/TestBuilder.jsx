// React
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// Toast
import { toast } from "sonner";

import { showTestError } from "../helpers/testError.helpers";

// Icons
import { ArrowLeft, Check, Loader2, Plus, ScanSearch, Users } from "lucide-react";

// Components
import Card from "@/shared/components/ui/Card";
import Button from "@/shared/components/ui/button/Button";
import Input from "@/shared/components/ui/input/Input";
import TestBlueprintTable from "./TestBlueprintTable";
import usePermissions from "@/shared/hooks/usePermissions";
import { planState, rowTotal } from "../helpers/blueprint.helpers";
import TestPlanCard from "./TestPlanCard";
import StudentPlanCard from "./StudentPlanCard";

// Hooks
import { useSubjects } from "@/features/subjects/queries/subjects.queries";
import {
  usePreviewTest,
  usePreviewStudentTest,
} from "../queries/diagnostics.mutations";

// Data
import { TEST_MODES } from "../data/diagnostics.data";

// Utils
import { cn } from "@/shared/utils/cn";
import { formatDateUz, todayInputValue } from "@/shared/utils/date.utils";

/**
 * YANGI TEST YIG'GICH.
 *
 * ⚠️ TO'RT QADAM VA TARTIB QAT'IY: KIM (sinf) → NIMA (fanlar, mavzu
 * qamrovi, qiyinlik va manba) → QACHON (nom, sana, vaqt) → TEKSHIRUV.
 * Ikkinchi qadam birinchisisiz ma'nosiz: mavzu chegarasi SINFNING
 * joriy mavzusidan chiqadi.
 *
 * ⚠️ TEKSHIRUVSIZ YARATILMAYDI va bu ataylab. Yaratish qaytarib
 * bo'lmaydigan ikki narsaga tegadi — pullik model chaqiruvlariga va
 * bankka yoziladigan savollarga. Odam avval sinf qaysi mavzuga
 * kelganini va nechta savol qayerdan olinishini ko'rishi kerak
 * (loyihadagi `preview` → `confirm` naqshi).
 *
 * ⚠️ O'QUVCHI SINFI VA SAVOL BAZASI SINFI — IKKI BOSHQA NARSA.
 * 7-sinf o'quvchisiga 6-sinf bazasidan savol berish odatiy hol
 * (takrorlash, bo'shliqni yopish), shuning uchun har fan qatorida
 * "Sinf (baza)" alohida tanlanadi.
 *
 * ⚠️ IKKI REJIM, BITTA FORMA (2026-11-12):
 *   · "Butun guruhga bitta to'plam" — avvalgi xatti-harakat: chegara
 *     SINFNING joriy mavzusidan, hammaga ayni savollar;
 *   · "Har o'quvchiga o'z savollari" — chegara HAR BOLANING o'z
 *     mavzu o'rnidan (`StudentTopicPlan`), savollar ham alohida.
 *
 * Ikki forma yozilsa, biriga qo'shilgan tekshiruv (mavzu oralig'i, AI
 * ruxsati, eskirgan reja) ikkinchisida tushib qolardi.
 */
const emptyRow = () => ({
  subjectId: "",
  grade: "",
  source: "bank",
  topicMode: "current",
  topicFrom: "",
  topicTo: "",
  easy: 0,
  medium: 0,
  hard: 0,
  // KO'NIKMA SONLARI — tanlov emas, son (`education.md` §17). Faqat
  // "Reading / Writing testlari" yoqilgan fanda ko'rsatiladi.
  reading: 0,
  writing: 0,
});

/** Serverga ketadigan shakl — panel hech qanday chegarani hisoblamaydi. */
const toPayloadRow = (row) => ({
  subjectId: row.subjectId,
  grade: row.grade ? Number(row.grade) : null,
  source: row.source,
  topicMode: row.topicMode,
  topicFrom: row.topicMode === "range" ? Number(row.topicFrom) || null : null,
  topicTo: row.topicMode === "range" ? Number(row.topicTo) || null : null,
  easy: Number(row.easy) || 0,
  medium: Number(row.medium) || 0,
  hard: Number(row.hard) || 0,
  reading: Number(row.reading) || 0,
  writing: Number(row.writing) || 0,
});

/**
 * Qatorlardagi xatolar — `index → { subjectId, counts, range }`.
 *
 * ⚠️ XATO MAYDONNING O'ZIDA ko'rsatiladi, faqat toast bilan emas: uch fanli
 * taqsimotda "Har qatorda fanni tanlang" degan xabar QAYSI qator ekanini
 * aytmasdi.
 */
const rowErrors = (rows) => {
  const map = new Map();
  rows.forEach((row, index) => {
    const error = {
      subjectId: !row.subjectId,
      counts: rowTotal(row) === 0,
      range:
        row.topicMode === "range" && (!Number(row.topicFrom) || !Number(row.topicTo)),
    };
    if (error.subjectId || error.counts || error.range) map.set(index, error);
  });
  return map;
};

/**
 * Tavsiya etilgan vaqt: savoliga ~1,5 daqiqa, yozma topshiriqqa 15 daqiqa,
 * 5 ga yaxlitlab, 10–180 oralig'ida. Faqat TAKLIF — admin o'zgartirsa,
 * u qiymat qoladi.
 */
const suggestDuration = (rows) => {
  const writing = rows.reduce((n, row) => n + (+row.writing || 0), 0);
  const others = rows.reduce((n, row) => n + rowTotal(row), 0) - writing;
  const minutes = others * 1.5 + writing * 15;
  return Math.max(10, Math.min(180, Math.ceil(minutes / 5) * 5));
};

const TestBuilder = ({ classes = [], onBuild, isPending, onCancel }) => {
  const { data: subjects = [] } = useSubjects();
  const { mutate: preview, isPending: isCheckingClass } = usePreviewTest();
  const { mutate: previewStudents, isPending: isCheckingStudents } =
    usePreviewStudentTest();

  const [classId, setClassId] = useState("");
  /**
   * HAR O'QUVCHIGA O'Z SAVOLLARI.
   *
   * ⚠️ SUKUT — YOQIQ (2026-12-22): qamrov har bolaning shaxsiy mavzu
   * o'rnidan olinadi ("nechanchi mavzudan nechanchi mavzugacha"). Ilgari
   * sukut o'chiq edi va butun guruh sinfning raqami bo'yicha bitta to'plam
   * olardi — 100 ta mavzu o'qigan ham, 150 ta o'qigan ham AYNI test.
   */
  const [perStudent, setPerStudent] = useState(true);
  const { can } = usePermissions();

  /**
   * TESTGA KIRMAYDIGAN O'QUVCHILAR.
   *
   * ⚠️ RO'YXAT "CHIQARILGANLAR" bo'yicha yuritiladi, "tanlanganlar"
   * bo'yicha EMAS: tekshiruvdan oldin guruhning kimligi noma'lum
   * (ro'yxat serverdan keladi) va bo'sh "tanlanganlar" ro'yxati
   * "hech kim" degan ma'noni berib qolardi.
   */
  const [excluded, setExcluded] = useState([]);
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({
    title: "",
    date: "",
    durationMin: 45,
    mode: "timed",
    description: "",
  });

  /**
   * ⚠️ NOM VA VAQT AVTOMATIK TAKLIF QILINADI, toki admin o'zi yozmaguncha:
   * "10-A · Matematika, Fizika · 19-dekabr, 2026" va savollar soniga mos
   * daqiqa. Ilgari nom bo'sh turar va yaratishda "Test nomini kiriting"
   * xatosi chiqardi; vaqt esa savol soniga qaramay doim 45 edi.
   */
  const [titleTouched, setTitleTouched] = useState(false);
  const [durationTouched, setDurationTouched] = useState(false);
  /** Xatolar birinchi urinishdan keyin ko'rsatiladi — bo'sh formada qizil yo'q. */
  const [showErrors, setShowErrors] = useState(false);

  const [plan, setPlan] = useState(null);
  const planRef = useRef(null);

  // Tekshiruv natijasi forma ostida chiqadi — unga o'zi aylantiriladi,
  // aks holda "Tekshirish" bosilgach hech narsa o'zgarmagandek ko'rinardi.
  useEffect(() => {
    if (plan) planRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [plan]);
  /** Reja AYNAN QAYSI TAQSIMOT uchun olingani — eskirganini bilish uchun. */
  const [planKey, setPlanKey] = useState(null);

  /**
   * O'QUVCHILAR MAVZULARI BOSHQA OYNADA OCHILGAN — qaytganda natija eskirgan.
   * Rejani u yerda o'zgartirish formani o'zgartirmaydi (`currentKey` bir xil),
   * lekin har bolaning oralig'i o'zgaradi: eski yashil natija bilan test
   * yaratilmasin.
   */
  const topicsOpenedRef = useRef(false);
  useEffect(() => {
    const onFocus = () => {
      if (!topicsOpenedRef.current) return;
      topicsOpenedRef.current = false;
      setPlanKey(null);
    };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);


  /**
   * ⚠️ TAQSIMOT O'ZGARSA REJA ESKIRADI. Usiz admin "Tekshirish" ni
   * bosib, keyin sonlarni o'zgartirib, eski (yashil) natijaga qarab
   * test yaratardi — holbuki tekshiruv boshqa taqsimot uchun qilingan.
   */
  const currentKey = useMemo(
    () => JSON.stringify({ classId, perStudent, rows: rows.map(toPayloadRow) }),
    [classId, perStudent, rows],
  );
  const stale = Boolean(plan) && planKey !== currentKey;

  // Reading/writing ham sanaladi — faqat reading'li qator ham to'liq test.
  const total = useMemo(() => rows.reduce((sum, r) => sum + rowTotal(r), 0), [rows]);

  const klass = classes.find((c) => c.id === classId) || null;

  const suggestedTitle = useMemo(() => {
    const names = [
      ...new Set(
        rows
          .map((r) => subjects.find((s) => s.id === r.subjectId)?.name)
          .filter(Boolean),
      ),
    ];
    if (!klass) return "";
    return [klass.name, names.join(", "), formatDateUz(form.date || todayInputValue())]
      .filter(Boolean)
      .join(" · ");
  }, [klass, rows, subjects, form.date]);

  const title = titleTouched ? form.title : suggestedTitle;
  const suggestedDuration = total > 0 ? suggestDuration(rows) : Number(form.durationMin) || 45;
  const durationMin = durationTouched ? form.durationMin : suggestedDuration;
  const errors = showErrors ? rowErrors(rows) : null;

  const selectClass = (id) => {
    setClassId(id);
    // Boshqa sinf — boshqa o'quvchilar: eski "chiqarilganlar" ma'nosiz.
    setExcluded([]);
    // Sinf tanlangach birinchi fan qatori O'ZI ochiladi — keyingi qadam
    // bo'sh "Fan qo'shilmagan" yozuvi bilan kutib turmaydi.
    if (id && rows.length === 0) setRows([emptyRow()]);
  };

  const setRow = useCallback(
    (index, patch) =>
      setRows((prev) =>
        prev.map((row, i) => {
          if (i !== index) return row;
          const next = { ...row, ...patch };

          /**
           * ⚠️ FAN ALMASHSA READING/WRITING SONI TOZALANADI: "Ingliz
           * tili" qatorida 4 ta reading yozib, keyin fanni "Matematika"
           * ga o'zgartirgan odam KO'RINMAYDIGAN son bilan qolib,
           * serverdan tushunarsiz xato olardi (ular faqat belgisi
           * yoqilgan fanga — §17).
           */
          if (patch.subjectId !== undefined) {
            const subject = subjects.find((item) => item.id === patch.subjectId);
            if (!subject?.skillTests) {
              next.reading = 0;
              next.writing = 0;
            }
          }

          return next;
        }),
      ),
    [subjects],
  );

  const planByIndex = useMemo(() => {
    if (!plan?.rows) return null;
    // ⚠️ ASL QATOR RAQAMI BO'YICHA: server reading/writing'ni alohida
    // qatorlarga yoyadi va `index` siljiydi — natija boshqa fanning
    // qatoriga yopishib qolardi. Bir asl qatordan bir nechta bo'lsa,
    // birinchisi (asosiy savollar) ko'rsatiladi.
    const map = new Map();
    for (const row of plan.rows) {
      const key = row.inputIndex ?? row.index;
      if (!map.has(key)) map.set(key, row);
    }
    return map;
  }, [plan]);

  /** Serverga bormasdan oldin ushlanadigan xatolar. */
  const validate = () => {
    if (!classId) return "Sinfni tanlang";
    if (!rows.length) return "Kamida bitta fan qo'shing";
    if (rows.some((r) => !r.subjectId)) return "Har qatorda fanni tanlang";
    if (total === 0) return "Savollar sonini kiriting";

    const badRange = rows.find(
      (r) => r.topicMode === "range" && (!Number(r.topicFrom) || !Number(r.topicTo)),
    );
    if (badRange) return "Mavzular oralig'ining ikkala chegarasini kiriting";

    return null;
  };

  const handleCheck = () => {
    setShowErrors(true);
    const error = validate();
    if (error) return toast.error(error);

    const payload = { classId, blueprint: rows.map(toPayloadRow) };
    const handlers = {
      onSuccess: (data) => {
        setPlan(data);
        setPlanKey(currentKey);
        // ⚠️ Chiqarilganlar SAQLANADI (faqat yangi ro'yxatda yo'qlari
        // tushadi): ilgari qayta tekshiruv ularni jimgina qaytarardi va
        // test hammaga yaratilardi. Sinf o'zgarganda ro'yxat baribir yangi.
        const ids = new Set((data.students ?? []).map((row) => row.student?.id));
        setExcluded((prev) => prev.filter((id) => ids.has(id)));
        if (!data.canBuild) {
          toast.warning("Taqsimotda tuzatilishi kerak joylar bor");
        }
      },
      // ⚠️ SABAB HAM CHIQADI ("Testni yaratish" bilan AYNI yo'l):
      // tekshiruvda ham xatoning `details` i tashlab yuborilardi.
      onError: (err) => showTestError(toast, err, "Tekshirib bo'lmadi"),
    };

    // ⚠️ IKKI YO'L, BITTA TUGMA: rejim bo'yicha boshqa endpoint, lekin
    // tekshiruv natijasi bilan ishlash qoidasi AYNI.
    if (perStudent) previewStudents(payload, handlers);
    else preview(payload, handlers);
  };

  const handleSubmit = () => {
    setShowErrors(true);
    const error = validate();
    if (error) return toast.error(error);
    if (!title.trim()) return toast.error("Test nomini kiriting");

    onBuild(
      {
        perStudent,
        title: title.trim(),
        description: form.description.trim() || undefined,
        mode: form.mode,
        durationMin: Number(durationMin) || suggestedDuration,
        classIds: [classId],
        // ⚠️ Sana BO'LSA — test o'sha kundan ochiladi; bo'lmasa darhol.
        availableFrom: form.date || undefined,
        blueprint: rows.map(toPayloadRow),
        // ⚠️ RO'YXAT FAQAT KIMDIR CHIQARILGANDA yuboriladi: bo'sh ro'yxat
        // serverda "guruhning hammasi" degani (`studentIds: null`).
        ...(perStudent && excluded.length > 0
          ? {
              studentIds: (plan?.students ?? [])
                .filter(
                  (row) =>
                    row.status === "ready" && !excluded.includes(row.student.id),
                )
                .map((row) => row.student.id),
            }
          : {}),
      },
      { onDone: reset },
    );
  };

  const reset = () => {
    setClassId("");
    setRows([]);
    setForm({ title: "", date: "", durationMin: 45, mode: "timed", description: "" });
    setPlan(null);
    setPlanKey(null);
    setPerStudent(true);
    setExcluded([]);
    setTitleTouched(false);
    setDurationTouched(false);
    setShowErrors(false);
  };

  const needsAi = rows.some((r) => r.source === "ai");
  const isChecking = isCheckingClass || isCheckingStudents;

  // Moslangan testda kamida bitta o'quvchi qolishi kerak: hammasi
  // chiqarilsa yaratadigan narsa qolmaydi.
  const readyStudents = perStudent
    ? (plan?.students ?? []).filter(
        (row) => row.status === "ready" && !excluded.includes(row.student.id),
      ).length
    : 1;

  // ⚠️ BITTA HAM SAVOL TOPILMASA YARATILMAYDI (sinf rejimi): ilgari tugma
  // faol turar va bo'sh test yaratilib, xato faqat ko'rib chiqishda chiqardi.
  const canSubmit =
    Boolean(plan) &&
    !stale &&
    plan.canBuild &&
    (perStudent || planState(plan) !== "blocked") &&
    !isPending &&
    readyStudents > 0;

  const hasClass = Boolean(classId);
  const checked = Boolean(plan) && !stale;
  const isTimed = form.mode !== "practice";

  return (
    <div className="space-y-4 pb-28">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="mb-1 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900"
            >
              <ArrowLeft className="size-4" />
              Testlar ro'yxati
            </button>
          )}
          <h2 className="text-lg font-semibold text-gray-900">Yangi diagnostika testi</h2>
          <p className="mt-0.5 text-sm text-gray-500">
            Sinf → fanlar va savollar → test ma'lumotlari → tekshirish
          </p>
        </div>
      </div>

      {/* ── 1. SINF ────────────────────────── */}
      <Card>
        <StepTitle n={1} done={hasClass}>
          Qaysi sinf uchun
        </StepTitle>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,360px)_1fr]">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-gray-700">Sinf</span>
            <select
              value={classId}
              onChange={(e) => selectClass(e.target.value)}
              className={cn(
                "h-11 w-full rounded-xl border bg-white px-3 text-sm outline-none focus:border-primary",
                showErrors && !classId ? "border-rose-300" : "border-gray-200",
              )}
            >
              <option value="">Sinfni tanlang</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>

          {/* ── REJIM ────────────────────────── */}
          <button
            type="button"
            onClick={() => setPerStudent((prev) => !prev)}
            className={cn(
              "flex items-start gap-3 rounded-xl border p-3 text-left transition-colors lg:mt-6",
              perStudent ? "border-primary bg-primary/5" : "border-gray-200 hover:border-gray-300",
            )}
          >
            <span
              className={cn(
                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border-2 transition-colors",
                perStudent ? "border-primary bg-primary" : "border-gray-300",
              )}
            >
              {perStudent && <Users className="size-3 text-white" strokeWidth={2.5} />}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-gray-900">
                Har o'quvchiga o'z savollari
              </span>
              <span className="mt-0.5 block text-xs text-gray-500">
                {perStudent
                  ? "Har bolaga o'zi kelgan mavzu oralig'idan savol tushadi."
                  : "O'chiq: butun sinfga bitta to'plam, sinfning joriy mavzusigacha."}
              </span>
            </span>
          </button>
        </div>
      </Card>

      {/* ⚠️ 2–3-QADAM SINFSIZ XIRA: mavzu chegarasi sinfning joriy
          mavzusidan chiqadi, ya'ni sinfsiz taqsimot ma'nosiz. */}
      <div
        className={cn("space-y-4 transition-opacity", !hasClass && "pointer-events-none opacity-50")}
        aria-disabled={!hasClass}
      >
        {/* ── 2. TAQSIMOT ────────────────────── */}
        <Card className="!p-0">
          <div className="p-4 xs:p-5">
            <StepTitle n={2} done={hasClass && total > 0 && !rowErrors(rows).size}>
              Fanlar va savollar
            </StepTitle>
            {!hasClass && (
              <p className="mt-1 text-sm text-gray-400">Avval sinfni tanlang</p>
            )}
          </div>

          <TestBlueprintTable
            rows={rows}
            subjects={subjects}
            planByIndex={planByIndex}
            canUseAi={can("diagnostics.ai")}
            errors={errors}
            disabled={isPending || !hasClass}
            onChange={setRow}
            onRemove={(index) => setRows((prev) => prev.filter((_, i) => i !== index))}
            onAdd={() => setRows((prev) => [...prev, emptyRow()])}
          />
        </Card>

        {/* ── 3. MA'LUMOTLAR ─────────────────── */}
        <Card>
          <StepTitle n={3} done={hasClass && Boolean(title.trim())}>
            Test ma'lumotlari
          </StepTitle>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
            <Field label="Test nomi">
              <Input
                value={title}
                onChange={(e) => {
                  setTitleTouched(true);
                  setForm((p) => ({ ...p, title: e.target.value }));
                }}
                placeholder="Masalan: Daraja testi"
                maxLength={120}
              />
            </Field>

            <Field label="Test turi">
              <select
                value={form.mode}
                onChange={(e) => setForm((p) => ({ ...p, mode: e.target.value }))}
                className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-primary"
              >
                {TEST_MODES.filter((m) => m.value !== "adaptive").map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </Field>

            {/* Amaliyotda vaqt chegarasi yo'q — maydon ko'rsatilmaydi. */}
            {isTimed && (
              <Field label="Vaqt (daqiqa)">
                <Input
                  type="number"
                  min={1}
                  max={300}
                  value={durationMin}
                  onChange={(e) => {
                    setDurationTouched(true);
                    setForm((p) => ({ ...p, durationMin: e.target.value }));
                  }}
                />
                {durationTouched && Number(durationMin) !== suggestedDuration && total > 0 && (
                  <button
                    type="button"
                    onClick={() => setDurationTouched(false)}
                    className="mt-1 text-xs text-primary hover:underline"
                  >
                    Tavsiya: {suggestedDuration} daqiqa
                  </button>
                )}
              </Field>
            )}

            <Field label="Ochilish sanasi">
              <Input
                type="date"
                value={form.date}
                onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
              />
              {!form.date && (
                <span className="mt-1 block text-xs text-gray-400">Bo'sh — darhol ochiladi</span>
              )}
            </Field>
          </div>

          <Field label="Tavsif (ixtiyoriy)" className="mt-4">
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm outline-none focus:border-primary"
            />
          </Field>
        </Card>
      </div>

      {/* ── 4. TEKSHIRUV ───────────────────── */}
      <div ref={planRef} className="scroll-mt-4" />
      {plan &&
        (perStudent ? (
          <StudentPlanCard
            plan={plan}
            stale={stale}
            canOpenTopics={can("topics.view")}
            onOpenTopics={() => {
              topicsOpenedRef.current = true;
            }}
            excluded={excluded}
            onToggleStudent={(studentId) =>
              setExcluded((prev) =>
                prev.includes(studentId)
                  ? prev.filter((id) => id !== studentId)
                  : [...prev, studentId],
              )
            }
            onToggleAll={() =>
              setExcluded((prev) =>
                prev.length > 0
                  ? []
                  : (plan.students ?? [])
                      .filter((row) => row.status === "ready")
                      .map((row) => row.student.id),
              )
            }
          />
        ) : (
          <TestPlanCard plan={plan} stale={stale} />
        ))}

      {/* ── PASTKI PANEL ───────────────────────
          ⚠️ YOPISHQOQ VA BITTA ASOSIY TUGMA: forma uzun, tugmalar esa
          ilgari eng pastda, bir-biriga o'xshash ikki ko'k tugma bo'lib
          turardi. Endi holatga qarab asosiy amal bitta: tekshirilmagan
          bo'lsa — "Tekshirish", tekshirilgan bo'lsa — "Testni yaratish". */}
      {/* `mr-14` — o'ng pastdagi "xato haqida xabar" tugmasi asosiy tugmani yopmasin. */}
      <div className="sticky bottom-3 z-10 mr-14">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white/95 p-3 shadow-lg backdrop-blur xs:px-4">
          <div className="min-w-0 text-sm">
            <p className="truncate font-medium text-gray-900">
              {klass ? klass.name : "Sinf tanlanmagan"}
              {total > 0 && (
                <span className="font-normal text-gray-500">
                  {" "}
                  · {rows.filter((r) => r.subjectId).length} fan · {total} ta savol
                  {isTimed ? ` · ${durationMin} daqiqa` : " · vaqtsiz"}
                </span>
              )}
            </p>
            <p className="truncate text-xs text-gray-500">
              {!plan
                ? "Yaratishdan oldin tekshiring: sinf qaysi mavzuga kelgani va savollar qayerdan olinishi ko'rinadi"
                : stale
                  ? "Taqsimot o'zgardi — qaytadan tekshiring"
                  : perStudent && readyStudents === 0
                    ? (plan?.students ?? []).some((row) => row.status === "ready")
                      ? "Birorta o'quvchi belgilanmagan"
                      : (plan?.students ?? []).find((row) => row.reason)?.reason ||
                        "Birorta o'quvchiga test tushmaydi"
                    : !perStudent && planState(plan) === "blocked"
                      ? "Bankda mos savol yo'q — tekshiruv natijasidagi takliflarni ko'ring"
                      : !perStudent && planState(plan) === "partial"
                        ? "Ba'zi savollar topilmadi — test kamroq savol bilan yaratiladi"
                        : needsAi
                      ? "Test qoralama bo'lib yaratiladi; AI yozgan savollar bankka qo'shiladi"
                      : "Test qoralama bo'lib yaratiladi va ko'rib chiqishga o'tasiz"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCancel || reset}
              className="px-2 text-sm font-medium text-gray-500 hover:text-gray-900"
            >
              Bekor qilish
            </button>

            {checked && (
              <Button
                variant="secondary"
                className="px-3"
                disabled={isChecking || isPending}
                onClick={handleCheck}
                title="Qayta tekshirish"
              >
                {isChecking ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <ScanSearch className="size-4" strokeWidth={1.5} />
                )}
              </Button>
            )}

            {checked ? (
              <Button className="px-5" disabled={!canSubmit} onClick={handleSubmit}>
                {isPending ? (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                ) : (
                  <Plus className="mr-2 size-4" strokeWidth={2} />
                )}
                Testni yaratish
              </Button>
            ) : (
              <Button className="px-5" disabled={isChecking || isPending} onClick={handleCheck}>
                {isChecking ? (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                ) : (
                  <ScanSearch className="mr-2 size-4" strokeWidth={1.5} />
                )}
                {stale ? "Qayta tekshirish" : "Tekshirish"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/** ⚠️ Raqamli nishon — qadamlar tartibi ko'z bilan o'qilishi uchun; bajarilgani yashil. */
const StepTitle = ({ n, done = false, children }) => (
  <div className="flex items-center gap-2.5">
    <span
      className={cn(
        "flex size-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white transition-colors",
        done ? "bg-emerald-500" : "bg-primary",
      )}
    >
      {done ? <Check className="size-3.5" strokeWidth={3} /> : n}
    </span>
    <h3 className="font-semibold text-gray-900">{children}</h3>
  </div>
);

const Field = ({ label, className, children }) => (
  <label className={cn("block", className)}>
    <span className="mb-1.5 block text-sm font-medium text-gray-700">{label}</span>
    {children}
  </label>
);

export default TestBuilder;
