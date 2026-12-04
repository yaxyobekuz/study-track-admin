// React
import { useMemo, useRef, useState } from "react";

// TanStack Query
import { useQuery } from "@tanstack/react-query";

// Toast
import { toast } from "sonner";

// Icons
import {
  Upload,
  FileText,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  ScanText,
} from "lucide-react";

// Components
import ResponsiveModal from "@/shared/components/ui/ResponsiveModal";
import SelectField from "@/shared/components/ui/select/SelectField";
import InputField from "@/shared/components/ui/input/InputField";
import Button from "@/shared/components/ui/button/Button";

// Utils
import { cn } from "@/shared/utils/cn";

// Hooks
import { useSubjects } from "@/features/subjects/queries/subjects.queries";

// Queries
import { bookQueries } from "../queries/diagnostics.queries";
import {
  useUploadBook,
  useDeleteBook,
  useReprocessBook,
} from "../queries/diagnostics.mutations";

// Data
import {
  BOOK_KIND_HINTS,
  BOOK_GRADE_OPTIONS,
  OCR_LOW_CONFIDENCE,
} from "../data/diagnostics.data";

/**
 * KITOB / TEST MANBASINI YUKLASH.
 *
 * ⚠️ YANGI FAYL ESKISINI ALMASHTIRMAYDI (biznes qarori, 2026-12-03):
 * fanga nechta darslik va test kerak bo'lsa, shuncha yuklanadi va hammasi
 * birga ishlatiladi. Shu sababli oyna "almashtirasizmi?" deb SO'RAMAYDI —
 * ro'yxatdan chiqarishning yagona yo'li o'chirish yoki arxivlash.
 */
export const UploadBookModal = () => (
  <ResponsiveModal
    name="uploadDiagnosticBook"
    title="Kitob yoki test yuklash"
    className="max-w-xl"
  >
    <UploadContent />
  </ResponsiveModal>
);

const UploadContent = ({ close, isLoading, setIsLoading }) => {
  const { data: subjects = [] } = useSubjects();
  const { mutate: uploadBook } = useUploadBook();

  const fileRef = useRef(null);
  const [form, setForm] = useState({
    subjectId: "",
    language: "uz",
    grade: "",
    kind: "book",
    title: "",
  });
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);

  /**
   * ⚠️ TURLAR RO'YXATI SERVERDAN, TANLANGAN FANGA KESILGAN holda keladi:
   * reading/writing faqat "Reading / Writing testlari" yoqilgan fanda
   * (amalda — ingliz tilida) chiqadi. Panelda ikkinchi nusxa yuritilsa,
   * eskirgan ekran ortiqcha tanlovni ko'rsatib turardi.
   */
  const { data: meta } = useQuery(bookQueries.meta(form.subjectId || null));

  const set = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const kinds = meta?.kinds || [];

  /**
   * ⚠️ FAN ALMASHSA TUR TOZALANADI: ingliz tiliga "Reading matnlari"
   * tanlab, keyin fanni almashtirgan odam KO'RINMAYDIGAN tanlov bilan
   * qolib, serverdan xato olardi. Ro'yxatning o'zi ham yangi fan uchun
   * qayta so'raladi (`bookQueries.meta(subjectId)`).
   */
  const pickSubject = (value) => {
    const next = subjects.find((item) => item.id === value) || null;
    setForm((prev) => ({
      ...prev,
      subjectId: value,
      kind: next?.skillTests ? prev.kind : "book",
    }));
  };

  const maxMb = meta?.maxFileMb ?? 300;
  const accept = useMemo(
    () =>
      (meta?.acceptedExtensions || ["pdf", "docx", "xlsx", "xls"])
        .map((extension) => `.${extension}`)
        .join(","),
    [meta],
  );

  const pickFile = (event) => {
    const picked = event.target.files?.[0] || null;
    if (!picked) return setFile(null);

    // ⚠️ HAJM BRAUZERDA HAM TEKSHIRILADI: chegaradan katta faylni serverga
    // yuborib, keyin rad etilishini kutish bir necha daqiqa va butun
    // kanalni bekorga band qilardi. Haqiqiy darvoza baribir serverda.
    if (picked.size > maxMb * 1024 * 1024) {
      toast.error(
        `Fayl juda katta (${(picked.size / 1024 / 1024).toFixed(0)} MB). Chegara — ${maxMb} MB`,
      );
      event.target.value = "";
      return setFile(null);
    }
    return setFile(picked);
  };

  const handleUpload = () => {
    if (!form.subjectId) return toast.error("Fanni tanlang");
    if (!file) return toast.error("Faylni tanlang");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("subjectId", form.subjectId);
    formData.append("language", form.language);
    formData.append("kind", form.kind);
    if (form.grade) formData.append("grade", form.grade);
    if (form.title.trim()) formData.append("title", form.title.trim());

    setIsLoading(true);
    setProgress(0);
    return uploadBook(
      {
        formData,
        onUploadProgress: (event) => {
          if (!event.total) return;
          setProgress(Math.round((event.loaded / event.total) * 100));
        },
      },
      {
        onSuccess: (res) => {
          close();
          toast.success(res?.message || "Yuklandi");
        },
        onError: (error) =>
          toast.error(error.response?.data?.message || "Xatolik yuz berdi"),
        onSettled: () => {
          setIsLoading(false);
          setProgress(0);
        },
      },
    );
  };

  return (
    <div className="space-y-4">
      <SelectField
        label="Fan"
        required
        value={form.subjectId}
        onChange={pickSubject}
        options={subjects.map((subject) => ({
          value: subject.id,
          label: subject.name,
        }))}
        placeholder="Fanni tanlang"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          label="Manba turi"
          value={form.kind}
          onChange={set("kind")}
          options={kinds.map((kind) => ({ value: kind.key, label: kind.label }))}
          // Bitta tanlov qolganda (til fani emas) tanlagich ortiqcha.
          disabled={kinds.length < 2}
        />
        <SelectField
          label="O'quv tili"
          required
          value={form.language}
          onChange={set("language")}
          options={(meta?.languages || []).map((language) => ({
            value: language.key,
            label: language.label,
          }))}
        />
      </div>

      {/* Tanlangan turning ma'nosi — admin "kitob" bilan "test" farqini
          oynaning o'zida ko'rishi kerak. */}
      <p className="flex gap-2 rounded-xl bg-gray-50 p-3 text-xs text-gray-600">
        <BookOpen className="mt-0.5 size-4 shrink-0 text-gray-400" strokeWidth={1.5} />
        {BOOK_KIND_HINTS[form.kind]}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          label="Sinf"
          value={form.grade}
          onChange={set("grade")}
          options={BOOK_GRADE_OPTIONS.filter((option) => option.value !== "none")}
          placeholder="Hamma sinf uchun"
        />
        <InputField
          label="Sarlavha"
          value={form.title}
          onChange={set("title")}
          placeholder="Fayl nomidan olinadi"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">
          Fayl <span className="text-rose-500">*</span>
        </label>
        <input
          ref={fileRef}
          type="file"
          accept={accept}
          onChange={pickFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl border border-dashed p-4 text-left transition",
            file
              ? "border-emerald-300 bg-emerald-50/50"
              : "border-gray-300 hover:border-gray-400 hover:bg-gray-50",
          )}
        >
          {file ? (
            <CheckCircle2 className="size-6 shrink-0 text-emerald-500" strokeWidth={1.5} />
          ) : (
            <Upload className="size-6 shrink-0 text-gray-400" strokeWidth={1.5} />
          )}
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-gray-900">
              {file ? file.name : "Faylni tanlang"}
            </span>
            <span className="block text-xs text-gray-500">
              {file
                ? `${(file.size / 1024 / 1024).toFixed(1)} MB`
                : `PDF, Word (.docx) yoki Excel (.xlsx) — ${maxMb} MB gacha`}
            </span>
          </span>
        </button>
      </div>

      {/* ⚠️ FOIZ KO'RSATILADI: katta fayl bir necha daqiqa ketadi va
          foydalanuvchi "qotib qoldi" deb o'ylab, oynani yopib yuborardi. */}
      {isLoading && progress > 0 && (
        <div>
          <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-blue-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs text-gray-500">
            Yuklanmoqda — {progress}%
            {progress === 100 ? " (fayl saqlanmoqda)" : ""}
          </p>
        </div>
      )}

      <p className="text-xs text-gray-400">
        Yuklangandan keyin matn <b>fonda o'qiladi</b>. Holat ro'yxatda
        ko'rinadi: tayyor bo'lgach AI savol yozishda shu manbadan foydalanadi.
        Skaner qilingan (rasmli) PDF ham qabul qilinadi — betlar rasmdan
        tanilgani uchun u bir necha daqiqa oladi.
      </p>

      <div className="flex flex-col-reverse gap-3.5 xs:flex-row xs:justify-end">
        <Button
          variant="secondary"
          className="w-full xs:w-32"
          onClick={close}
          disabled={isLoading}
        >
          Bekor qilish
        </Button>
        <Button
          className="w-full xs:w-36"
          onClick={handleUpload}
          disabled={isLoading}
        >
          Yuklash{isLoading && "..."}
        </Button>
      </div>
    </div>
  );
};

/**
 * MANBANI O'CHIRISH.
 *
 * ⚠️ O'CHIRISH SHARTSIZ (biznes qarori, 2026-12-03): manba o'z-o'zidan
 * yo'qolmaydi, ya'ni ro'yxatdan chiqarishning yagona yo'li shu amal.
 * Lekin undan yozilgan savollar BANKDA QOLADI — oyna buni OLDINDAN
 * aytadi, chunki "qaysi kitobdan" degan iz uziladi va uni qaytarib
 * bo'lmaydi.
 */
export const DeleteBookModal = () => (
  <ResponsiveModal name="deleteDiagnosticBook" title="Manbani o'chirish">
    <DeleteContent />
  </ResponsiveModal>
);

const DeleteContent = ({ close, isLoading, setIsLoading, book }) => {
  const { mutate: deleteBook } = useDeleteBook();

  const handleDelete = () => {
    setIsLoading(true);
    deleteBook(book.id, {
      onSuccess: (res) => {
        close();
        toast.success(res?.message || "O'chirildi");
      },
      onError: (error) =>
        toast.error(error.response?.data?.message || "Xatolik yuz berdi"),
      onSettled: () => setIsLoading(false),
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        <span className="font-medium text-gray-900">{book?.title}</span> —{" "}
        {book?.kindLabel}. Fayl va undan o'qilgan matn butunlay o'chiriladi.
      </p>

      {book?.questionCount > 0 && (
        <div className="flex gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
          <AlertTriangle className="size-4 shrink-0" strokeWidth={1.5} />
          <span>
            Bu manbadan <b>{book.questionCount} ta savol</b> yozilgan. Savollar
            bankda qoladi, lekin ularda "qaysi kitobdan" degan iz yo'qoladi.
            Izni saqlash kerak bo'lsa — o'chirish o'rniga <b>arxivlang</b>.
          </span>
        </div>
      )}

      <div className="flex flex-col-reverse gap-3.5 xs:flex-row xs:justify-end">
        <Button
          variant="secondary"
          className="w-full xs:w-32"
          onClick={close}
          disabled={isLoading}
        >
          Bekor qilish
        </Button>
        <Button
          variant="destructive"
          className="w-full xs:w-36"
          disabled={isLoading}
          onClick={handleDelete}
        >
          O'chirish{isLoading && "..."}
        </Button>
      </div>
    </div>
  );
};

/**
 * O'QILGAN MATNNI KO'RISH.
 *
 * ⚠️ NAMUNA KERAK: "tayyor" degan yozuvning O'ZI hech narsani isbotlamaydi.
 * Admin matn haqiqatan to'g'ri o'qilganini (kodlash buzilmagan, sarlavhalar
 * joyida) KO'RISHI kerak — aks holda buzuq matndan yozilgan savollar faqat
 * o'quvchi ekranida ma'lum bo'lardi.
 */
export const BookPreviewModal = () => (
  <ResponsiveModal
    name="previewDiagnosticBook"
    title="O'qilgan matn"
    className="max-w-2xl"
  >
    <PreviewContent />
  </ResponsiveModal>
);

const PreviewContent = ({ book }) => {
  const { data: detail, isLoading } = useQuery(bookQueries.detail(book?.id));
  const { mutate: reprocess, isPending } = useReprocessBook();

  if (isLoading) {
    return <p className="py-8 text-center text-sm text-gray-500">Yuklanmoqda…</p>;
  }
  if (!detail) return null;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Holat" value={detail.statusLabel} />
        <Stat label="Format" value={detail.fileFormatLabel} />
        <Stat
          label={detail.fileFormat === "xlsx" ? "Varaqlar" : "Betlar"}
          value={detail.pageCount ?? "—"}
        />
        <Stat label="Bo'laklar" value={detail.chunkCount || "—"} />
      </div>

      <OcrNote detail={detail} />

      {detail.truncated && (
        <p className="flex gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
          Fayl juda katta bo'lgani uchun matnning bir qismi o'qilmadi. Kitobni
          bo'limlarga bo'lib yuklash tavsiya etiladi.
        </p>
      )}

      {detail.failReason && (
        <div className="rounded-xl bg-rose-50 p-3">
          <p className="text-xs text-rose-800">{detail.failReason}</p>
          <Button
            variant="secondary"
            className="mt-2 w-full xs:w-36"
            disabled={isPending}
            onClick={() =>
              reprocess(detail.id, {
                onSuccess: (res) => toast.success(res?.message || "Navbatga qo'yildi"),
                onError: (error) =>
                  toast.error(error.response?.data?.message || "Xatolik"),
              })
            }
          >
            Qayta o'qish{isPending && "..."}
          </Button>
        </div>
      )}

      {detail.samples?.length > 0 ? (
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700">
            Matnning boshidan namunalar
          </p>
          {detail.samples.map((sample) => (
            <div key={sample.index} className="rounded-xl bg-gray-50 p-3">
              <p className="mb-1 flex items-center gap-1.5 text-xs font-medium text-gray-500">
                <FileText className="size-3.5 shrink-0" strokeWidth={1.5} />
                {sample.heading || "Sarlavhasiz"}
                {sample.page ? ` · ${sample.page}-bet` : ""}
              </p>
              <p className="whitespace-pre-wrap text-xs leading-relaxed text-gray-700">
                {sample.text}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-6 text-center text-sm text-gray-500">
          Matn hali o'qilmagan
        </p>
      )}
    </div>
  );
};

/**
 * SKANER QILINGAN BETLAR — rasmdan tanilgan matn haqida ochiq ma'lumot.
 *
 * ⚠️ JIM QOLMASLIGI KERAK: tanilgan matnda xato bo'lishi mumkin va AI
 * undan savol yozadi. Ishonch past bo'lsa admin buni ko'rib, aniqroq
 * skaner yoki matnli nusxa qidirishi kerak.
 */
const OcrNote = ({ detail }) => {
  if (!detail.ocrTotal) return null;

  if (detail.status === "processing") {
    return (
      <p className="flex gap-2 rounded-xl bg-blue-50 p-3 text-xs text-blue-800">
        <ScanText className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
        Kitob skaner qilingan — betlar rasmdan tanilmoqda: {detail.ocrPages} /{" "}
        {detail.ocrTotal} bet
        {detail.ocrLanguageLabel ? ` (${detail.ocrLanguageLabel})` : ""}.
      </p>
    );
  }

  if (!detail.ocrPages) return null;
  const low = detail.ocrConfidence != null && detail.ocrConfidence < OCR_LOW_CONFIDENCE;

  return (
    <p
      className={cn(
        "flex gap-2 rounded-xl p-3 text-xs",
        low ? "bg-amber-50 text-amber-800" : "bg-gray-50 text-gray-700",
      )}
    >
      {low ? (
        <AlertTriangle className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
      ) : (
        <ScanText className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
      )}
      <span>
        {detail.ocrPages} bet skaner qilingan — matni rasmdan tanildi
        {detail.ocrLanguageLabel ? ` (${detail.ocrLanguageLabel.toLowerCase()} tili)` : ""}
        {detail.ocrConfidence != null ? `, ishonch ${detail.ocrConfidence}%` : ""}.
        {low
          ? " Sifat past: tanilgan matnda xato ko'p bo'lishi mumkin — aniqroq skaner qilingan yoki matnli nusxasini yuklash tavsiya etiladi."
          : " Quyidagi namunalarda matn to'g'ri o'qilganini tekshiring."}
      </span>
    </p>
  );
};

const Stat = ({ label, value }) => (
  <div className="rounded-xl bg-gray-50 p-3">
    <p className="text-xs text-gray-500">{label}</p>
    <p className="mt-0.5 truncate text-sm font-semibold text-gray-900">{value}</p>
  </div>
);
