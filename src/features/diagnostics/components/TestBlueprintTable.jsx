// Icons
import { Minus, Plus, Trash2 } from "lucide-react";

// Components
import Button from "@/shared/components/ui/button/Button";
import Input from "@/shared/components/ui/input/Input";

// Data
import {
  GRADES,
  BLUEPRINT_SOURCES,
  BLUEPRINT_SKILLS,
  BLUEPRINT_LEVELS,
  TOPIC_MODES,
  MAX_WRITING_TASKS,
} from "../data/diagnostics.data";

// Utils
import { cn } from "@/shared/utils/cn";
import { rowTotal } from "../helpers/blueprint.helpers";

/**
 * FANLAR VA SAVOLLAR TAQSIMOTI — har fan alohida KARTA.
 *
 * Har karta: qaysi fandan, qaysi sinf bazasidan, QAYSI MAVZULAR
 * ORALIG'IDAN, nechta oson / o'rta / qiyin savol va ularni QAYERDAN
 * olish (bank yoki AI).
 *
 * ⚠️ JADVAL EMAS, KARTA (2026-12-19). Avvalgi 11 ustunli jadvalda "Jami"
 * va o'chirish tugmasi 1440 px ekranda ham ko'rinmay qolardi, telefonda
 * esa forma umuman ishlatib bo'lmasdi. Kartada uch qator — "nima",
 * "qayerdan", "nechta" — har qanday kenglikda o'qiladi.
 *
 * ⚠️ MAVZU ORALIG'I SINFGA BOG'LIQ. "Hozirgi mavzugacha" degan tanlov
 * server tomonda sinfning joriy mavzusiga aylanadi
 * (`diagnosticTopicScope.service.js`), ya'ni chegarani panel
 * HISOBLAMAYDI — u faqat tanlovni yuboradi va serverdan kelgan raqamni
 * ko'rsatadi. Ikkinchi hisob yozilsa, oynadagi "42" bilan testdagi
 * chegara bir-biriga mos kelmay qolardi.
 *
 * ⚠️ "O'TIB KETDI" OGOHLANTIRISHINI HAM SERVER AYTADI. Panelda
 * `topicTo > joriy` tekshiruvi qotirilsa, u joriy mavzuni eskirgan
 * reja bilan solishtirardi — sinf oraliqda oldinga ketgan bo'lishi
 * mumkin.
 *
 * @param {object} props
 * @param {Map<number, object>|null} [props.errors] - qator → { subjectId, counts, range }
 */
const TestBlueprintTable = ({
  rows,
  subjects = [],
  planByIndex = null,
  errors = null,
  disabled = false,
  canUseAi = true,
  onChange,
  onRemove,
  onAdd,
}) => {
  const total = rows.reduce((sum, row) => sum + rowTotal(row), 0);

  return (
    <div className="space-y-3 px-4 pb-4 xs:px-5 xs:pb-5">
      {rows.length === 0 && (
        <p className="rounded-xl border border-dashed border-gray-200 py-8 text-center text-sm text-gray-400">
          Hali fan qo'shilmagan
        </p>
      )}

      {rows.map((row, index) => (
        <SubjectCard
          key={index}
          index={index}
          row={row}
          subjects={subjects}
          plan={planByIndex?.get(index) ?? null}
          error={errors?.get(index) ?? null}
          disabled={disabled}
          canUseAi={canUseAi}
          canRemove={rows.length > 1}
          onChange={(patch) => onChange(index, patch)}
          onRemove={() => onRemove(index)}
        />
      ))}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <Button variant="secondary" className="px-3.5" disabled={disabled} onClick={onAdd}>
          <Plus className="mr-2 size-4" strokeWidth={2} />
          Yana fan qo'shish
        </Button>

        {total > 0 && (
          <p className="text-sm text-gray-500">
            Jami: <span className="font-semibold text-gray-900">{total}</span> ta savol
          </p>
        )}
      </div>
    </div>
  );
};

const SubjectCard = ({
  index,
  row,
  subjects,
  plan,
  error,
  disabled,
  canUseAi,
  canRemove,
  onChange,
  onRemove,
}) => {
  const subject = subjects.find((item) => item.id === row.subjectId);
  const skillTests = Boolean(subject?.skillTests);
  const sum = rowTotal(row);

  return (
    <div
      className={cn(
        "rounded-2xl border p-3.5 xs:p-4",
        error ? "border-rose-200 bg-rose-50/30" : "border-gray-200 bg-white",
      )}
    >
      {/* ── NIMA VA QAYERDAN ─────────────── */}
      <div className="flex items-start gap-2.5">
        <span className="mt-2.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-xs font-semibold text-gray-500">
          {index + 1}
        </span>

        <div className="grid min-w-0 flex-1 gap-2.5 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <Labeled label="Fan">
            <select
              disabled={disabled}
              value={row.subjectId}
              onChange={(e) => onChange({ subjectId: e.target.value })}
              className={cn(selectClass, error?.subjectId && invalidClass)}
            >
              <option value="">Fanni tanlang</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </Labeled>

          {/* O'quvchi sinfi va savol bazasi sinfi — ikki boshqa narsa:
              takrorlash uchun 7-sinfga 6-sinf bazasidan ham berish mumkin. */}
          <Labeled label="Savollar bazasi">
            <select
              disabled={disabled}
              value={row.grade}
              onChange={(e) => onChange({ grade: e.target.value })}
              className={selectClass}
            >
              <option value="">Barcha sinflar</option>
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  {g}-sinf
                </option>
              ))}
            </select>
          </Labeled>

          <Labeled label="Manba">
            <select
              disabled={disabled}
              value={row.source}
              onChange={(e) => onChange({ source: e.target.value })}
              className={selectClass}
            >
              {/* ⚠️ AI — ALOHIDA RUXSAT (`diagnostics.ai`): ruxsatsiz odam
                  uni tanlab, oxirida "Testni yaratish"da 403 olardi. Allaqachon
                  tanlangan bo'lsa ko'rinib turadi (yashirin qiymat bo'lmasin). */}
              {BLUEPRINT_SOURCES.filter(
                (item) => item.value !== "ai" || canUseAi || row.source === "ai",
              ).map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </Labeled>
        </div>

        {canRemove && (
          <button
            type="button"
            title="Fanni olib tashlash"
            aria-label="Fanni olib tashlash"
            disabled={disabled}
            onClick={onRemove}
            className="mt-6 rounded-lg p-2 text-gray-400 transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
          >
            <Trash2 className="size-4" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* ── MAVZU QAMROVI ──────────────────── */}
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 sm:pl-[34px]">
        <span className="text-sm text-gray-500">Mavzular:</span>
        <div className="flex rounded-lg bg-gray-100 p-0.5">
          {TOPIC_MODES.map((item) => (
            <button
              key={item.value}
              type="button"
              title={item.hint}
              disabled={disabled}
              onClick={() => onChange({ topicMode: item.value })}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                row.topicMode === item.value
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-800",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {row.topicMode === "range" && (
          <span className="flex items-center gap-1.5">
            <Input
              type="number"
              min={1}
              disabled={disabled}
              value={row.topicFrom}
              placeholder="dan"
              aria-label="Mavzudan"
              onChange={(e) => onChange({ topicFrom: e.target.value })}
              className={cn("h-8 w-16 text-center", error?.range && invalidClass)}
            />
            <span className="text-gray-400">—</span>
            <Input
              type="number"
              min={1}
              disabled={disabled}
              value={row.topicTo}
              placeholder="gacha"
              aria-label="Mavzugacha"
              onChange={(e) => onChange({ topicTo: e.target.value })}
              className={cn("h-8 w-16 text-center", error?.range && invalidClass)}
            />
          </span>
        )}

        {/* Serverdan kelgan JORIY mavzu — panel hisoblamaydi. */}
        {plan?.currentTopicNumber != null && (
          <span className="text-xs text-gray-500">
            Sinf hozir <b className="text-gray-700">{plan.currentTopicNumber}</b>-mavzuda
            {plan.totalTopics ? ` (jami ${plan.totalTopics})` : ""}
          </span>
        )}
      </div>
      {plan?.reason && (
        <p className="mt-1.5 text-xs font-medium text-rose-600 sm:pl-[34px]">{plan.reason}</p>
      )}

      {/* ── NECHTA ─────────────────────────── */}
      <div className="mt-3 flex flex-wrap items-end gap-x-4 gap-y-3 sm:pl-[34px]">
        {BLUEPRINT_LEVELS.map((lvl) => (
          <Stepper
            key={lvl.key}
            label={lvl.label}
            value={row[lvl.key]}
            max={100}
            invalid={error?.counts}
            disabled={disabled}
            onChange={(value) => onChange({ [lvl.key]: value })}
          />
        ))}

        {/* Reading/writing — faqat belgisi yoqilgan fanda (`Subject.skillTests`). */}
        {skillTests &&
          BLUEPRINT_SKILLS.map((item) => (
            <Stepper
              key={item.key}
              label={item.label}
              value={row[item.key] ?? 0}
              max={item.key === "writing" ? MAX_WRITING_TASKS : 100}
              disabled={disabled}
              onChange={(value) => onChange({ [item.key]: value })}
            />
          ))}

        <span className="ml-auto pb-1.5 text-sm text-gray-500">
          {sum > 0 ? (
            <>
              <b className="text-gray-900">{sum}</b> ta savol
            </>
          ) : (
            <span className={error?.counts ? "text-rose-600" : ""}>savol soni kiritilmagan</span>
          )}
        </span>
      </div>
    </div>
  );
};

/** Savol soni — klaviaturadan ham, −/+ bilan ham. */
const Stepper = ({ label, value, max, invalid, disabled, onChange }) => {
  const n = Number(value) || 0;
  const set = (next) => onChange(String(Math.max(0, Math.min(max, next))));
  return (
    <div>
      <span className="mb-1 block text-xs font-medium text-gray-500">{label}</span>
      <div
        className={cn(
          "flex h-9 items-center rounded-lg border bg-white",
          invalid ? "border-rose-300" : "border-gray-200",
        )}
      >
        <button
          type="button"
          aria-label={`${label}: kamaytirish`}
          disabled={disabled || n <= 0}
          onClick={() => set(n - 1)}
          className="flex h-full w-8 items-center justify-center text-gray-500 hover:text-gray-900 disabled:opacity-30"
        >
          <Minus className="size-3.5" />
        </button>
        <input
          type="number"
          min={0}
          max={max}
          disabled={disabled}
          value={value}
          aria-label={label}
          onFocus={(e) => e.target.select()}
          onChange={(e) => onChange(e.target.value)}
          className="h-full w-10 border-x border-gray-100 bg-transparent text-center text-sm tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
        />
        <button
          type="button"
          aria-label={`${label}: oshirish`}
          disabled={disabled || n >= max}
          onClick={() => set(n + 1)}
          className="flex h-full w-8 items-center justify-center text-gray-500 hover:text-gray-900 disabled:opacity-30"
        >
          <Plus className="size-3.5" />
        </button>
      </div>
    </div>
  );
};

const Labeled = ({ label, children }) => (
  <label className="block min-w-0">
    <span className="mb-1 block text-xs font-medium text-gray-500">{label}</span>
    {children}
  </label>
);

const selectClass = cn(
  "h-10 w-full rounded-lg border border-gray-200 bg-white px-2.5 text-sm",
  "outline-none focus:border-primary disabled:bg-gray-50 disabled:text-gray-400",
);

const invalidClass = "border-rose-300 bg-rose-50/40";

export default TestBlueprintTable;
