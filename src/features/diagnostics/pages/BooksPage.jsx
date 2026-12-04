// React
import { useMemo, useState } from "react";

// Router
import { useOutletContext } from "react-router-dom";
import { createPortal } from "react-dom";

// TanStack Query
import { useQuery } from "@tanstack/react-query";

// Toast
import { toast } from "sonner";

// Icons
import {
  Upload,
  BookOpen,
  FileText,
  Download,
  Trash2,
  RefreshCw,
  Archive,
  ArchiveRestore,
  Loader2,
} from "lucide-react";

// Components
import Card from "@/shared/components/ui/Card";
import Button from "@/shared/components/ui/button/Button";
import Table, { Td, Tr } from "@/shared/components/ui/Table";
import EmptyState from "@/shared/components/ui/EmptyState";
import Pagination from "@/shared/components/ui/Pagination";
import InputField from "@/shared/components/ui/input/InputField";
import SelectField from "@/shared/components/ui/select/SelectField";
import Can from "@/shared/components/guards/Can";
import { Badge } from "../components/ToneBadge";
import {
  UploadBookModal,
  DeleteBookModal,
  BookPreviewModal,
} from "../components/BookModals";

// Hooks
import useModal from "@/shared/hooks/useModal";
import useDebounce from "@/shared/hooks/useDebounce";
import { useSubjects } from "@/features/subjects/queries/subjects.queries";

// Queries
import { bookQueries } from "../queries/diagnostics.queries";
import { useUpdateBook, useReprocessBook } from "../queries/diagnostics.mutations";

// Utils
import { formatDateUz } from "@/shared/utils/date.utils";
import { cn } from "@/shared/utils/cn";

// Data
import {
  BOOK_STATUS_BADGE,
  BOOK_KIND_BADGE,
  BOOK_GRADE_OPTIONS,
  OCR_LOW_CONFIDENCE,
} from "../data/diagnostics.data";

/**
 * KITOB VA TEST MANBALARI — AI savol yozganda birinchi manba.
 *
 * To'liq qoida: serverda `.claude/rules/education.md` §16.
 *
 * ⚠️ BIR NECHTA MANBA YONMA-YON TURADI: yangi fayl yuklash eskisini
 * ALMASHTIRMAYDI — fanga nechta darslik va test kerak bo'lsa, shuncha
 * yuklanadi va hammasi birga ishlatiladi. Ro'yxatdan chiqarishning yagona
 * yo'li — o'chirish yoki arxivlash.
 *
 * ⚠️ RUXSAT IKKI DARAJADA: ro'yxatni ko'rish `diagnostics.view` bilan
 * (sarlavha va holat hech narsani ochib bermaydi), yuklash / o'chirish /
 * faylni olish esa `diagnostics.books` bilan — kitob mualliflik huquqi
 * bilan himoyalangan material.
 */
const BooksPage = () => {
  const { filterSlot } = useOutletContext();
  const { openModal } = useModal();

  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    subjectId: "",
    kind: "",
    language: "",
    grade: "",
    status: "",
    isActive: "true",
  });

  const debouncedSearch = useDebounce(filters.search, 400);

  const params = useMemo(
    () => ({
      page,
      limit: 25,
      search: debouncedSearch,
      subjectId: filters.subjectId,
      kind: filters.kind,
      language: filters.language,
      grade: filters.grade,
      status: filters.status,
      isActive: filters.isActive,
    }),
    [page, debouncedSearch, filters],
  );

  const { data, isLoading } = useQuery(bookQueries.list(params));
  const { data: meta } = useQuery(bookQueries.meta());
  const { data: subjects = [] } = useSubjects();
  const { mutate: updateBook } = useUpdateBook();
  const { mutate: reprocess } = useReprocessBook();

  const rows = data?.data ?? [];
  const pagination = data?.pagination;

  const setFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  /**
   * ⚠️ FAYL ALOHIDA OYNADA OCHILADI, axios bilan OLINMAYDI: server
   * imzolangan havolaga yo'naltiradi va fayl 300 MB gacha bo'lishi
   * mumkin — uni buferga olish brauzer yorlig'ini muzlatib qo'yardi.
   */
  const handleDownload = (book) => {
    const base = import.meta.env.VITE_API_URL || "/api";
    window.open(`${base}/diagnostic-books/${book.id}/download`, "_blank");
  };

  const handleArchive = (book) =>
    updateBook(
      { id: book.id, data: { isActive: !book.isActive } },
      {
        onSuccess: () =>
          toast.success(
            book.isActive
              ? `"${book.title}" arxivlandi — yangi savol yozishda ishlatilmaydi`
              : `"${book.title}" arxivdan qaytarildi`,
          ),
        onError: (error) =>
          toast.error(error.response?.data?.message || "Xatolik yuz berdi"),
      },
    );

  const handleReprocess = (book) =>
    reprocess(book.id, {
      onSuccess: (res) => toast.success(res?.message || "Navbatga qo'yildi"),
      onError: (error) =>
        toast.error(error.response?.data?.message || "Xatolik yuz berdi"),
    });

  return (
    <div className="space-y-4">
      {filterSlot &&
        createPortal(
          <>
            <div className="w-[190px]">
              <InputField
                type="search"
                name="search"
                label="Qidiruv"
                placeholder="Sarlavha yoki fayl"
                value={filters.search}
                onChange={(event) => setFilter("search", event.target.value)}
              />
            </div>

            <div className="w-[150px]">
              <SelectField
                name="subjectId"
                label="Fan"
                value={filters.subjectId}
                options={[
                  { value: "", label: "Barcha fanlar" },
                  ...subjects.map((subject) => ({
                    value: subject.id,
                    label: subject.name,
                  })),
                ]}
                onChange={(value) => setFilter("subjectId", value)}
              />
            </div>

            <div className="w-[150px]">
              <SelectField
                name="kind"
                label="Turi"
                value={filters.kind}
                options={[
                  { value: "", label: "Barchasi" },
                  ...(meta?.kinds || []).map((kind) => ({
                    value: kind.key,
                    label: kind.label,
                  })),
                ]}
                onChange={(value) => setFilter("kind", value)}
              />
            </div>

            <div className="w-[120px]">
              <SelectField
                name="language"
                label="Til"
                value={filters.language}
                options={[
                  { value: "", label: "Barcha tillar" },
                  ...(meta?.languages || []).map((language) => ({
                    value: language.key,
                    label: language.label,
                  })),
                ]}
                onChange={(value) => setFilter("language", value)}
              />
            </div>

            <div className="w-[150px]">
              <SelectField
                name="grade"
                label="Sinf"
                value={filters.grade}
                options={BOOK_GRADE_OPTIONS}
                onChange={(value) => setFilter("grade", value)}
              />
            </div>

            <div className="w-[130px]">
              <SelectField
                name="status"
                label="Holati"
                value={filters.status}
                options={[
                  { value: "", label: "Barchasi" },
                  ...(meta?.statuses || []).map((status) => ({
                    value: status.key,
                    label: status.label,
                  })),
                ]}
                onChange={(value) => setFilter("status", value)}
              />
            </div>

            <div className="w-[130px]">
              <SelectField
                name="isActive"
                label="Arxiv"
                value={filters.isActive}
                options={[
                  { value: "true", label: "Faol" },
                  { value: "false", label: "Arxivlangan" },
                  { value: "", label: "Hammasi" },
                ]}
                onChange={(value) => setFilter("isActive", value)}
              />
            </div>
          </>,
          filterSlot,
        )}

      {/* ⚠️ MODULNING VA'DASI EKRANDA YOZILADI: admin "kitob yuklasam
          savollar kitobdan yoziladi" degan qoidani shu yerda o'qiydi,
          aks holda u faqat hujjatda qolardi. */}
      <Card className="flex flex-wrap items-start justify-between gap-3 p-4">
        <p className="flex max-w-2xl gap-2 text-sm text-gray-600">
          <BookOpen
            className="mt-0.5 size-4 shrink-0 text-gray-400"
            strokeWidth={1.5}
          />
          <span>
            AI diagnostika savolini yozganda <b>avval shu yerdagi kitobdan</b>{" "}
            mavzuga mos parcha izlaydi va savolni aynan o'sha matndan tuzadi.
            Mavzuga kitobdan parcha topilmasa — modelning umumiy bilimidan
            foydalaniladi. Skaner qilingan (rasmli) kitob ham o'qiladi.
          </span>
        </p>

        <Can do="diagnostics.books">
          <Button
            icon={Upload}
            onClick={() => openModal("uploadDiagnosticBook")}
            className="shrink-0"
          >
            Yuklash
          </Button>
        </Can>
      </Card>

      {isLoading ? (
        <Card className="p-8 text-center text-sm text-gray-500">
          Yuklanmoqda…
        </Card>
      ) : rows.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="Manba yo'q"
          description="Darslik yoki tayyor test faylini yuklang — AI savollarni shundan yozadi"
        />
      ) : (
        <>
          <Table
            columns={[
              { label: "#", align: "right" },
              "Sarlavha",
              "Fan",
              "Turi",
              "Til / sinf",
              "Hajm",
              { label: "Matn", align: "center" },
              "Holati",
              "Yuklangan",
              { label: "", align: "right" },
            ]}
          >
            {rows.map((book, index) => (
              <Tr
                key={book.id}
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => openModal("previewDiagnosticBook", { book })}
              >
                <Td align="right" className="text-gray-400">
                  {((pagination?.page ?? 1) - 1) * (pagination?.limit ?? 25) +
                    index +
                    1}
                </Td>

                <Td>
                  <p
                    className={cn(
                      "max-w-[260px] truncate font-medium",
                      book.isActive
                        ? "text-gray-900"
                        : "text-gray-400 line-through",
                    )}
                  >
                    {book.title}
                  </p>
                  <p className="flex items-center gap-1 text-xs text-gray-500">
                    <FileText className="size-3 shrink-0" strokeWidth={1.5} />
                    {book.fileFormatLabel}
                    {book.questionCount > 0
                      ? ` · ${book.questionCount} ta savol yozilgan`
                      : ""}
                  </p>
                </Td>

                <Td className="text-gray-700">{book.subject?.name || "—"}</Td>

                <Td>
                  <Badge className={BOOK_KIND_BADGE[book.kind]}>
                    {book.kindLabel}
                  </Badge>
                </Td>

                <Td className="text-gray-700">
                  {book.languageLabel}
                  <span className="block text-xs text-gray-500">
                    {book.gradeLabel || "Hamma sinf"}
                  </span>
                </Td>

                <Td className="whitespace-nowrap text-gray-700">
                  {(book.sizeBytes / 1024 / 1024).toFixed(1)} MB
                </Td>

                {/* O'qilgan matnning o'lchovi — "tayyor" yozuvining isboti. */}
                <Td align="center" className="whitespace-nowrap text-gray-700">
                  {book.status === "ready" ? (
                    <>
                      {book.chunkCount} bo'lak
                      {book.pageCount ? (
                        <span className="block text-xs text-gray-500">
                          {book.pageCount}{" "}
                          {book.fileFormat === "xlsx" ? "varaq" : "bet"}
                        </span>
                      ) : null}
                      {/* Matn rasmdan tanilgan bo'lsa — bu ochiq aytiladi. */}
                      {book.ocrPages > 0 && (
                        <span
                          className={`block text-xs ${
                            book.ocrConfidence != null &&
                            book.ocrConfidence < OCR_LOW_CONFIDENCE
                              ? "text-amber-700"
                              : "text-gray-500"
                          }`}
                        >
                          {book.ocrPages} bet rasmdan
                          {book.ocrConfidence != null && ` · ${book.ocrConfidence}%`}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </Td>

                <Td>
                  <Badge className={BOOK_STATUS_BADGE[book.status]}>
                    {["pending", "processing"].includes(book.status) && (
                      <Loader2 className="size-3 animate-spin" strokeWidth={2} />
                    )}
                    {book.statusLabel}
                  </Badge>
                  {/* Skaner qilingan kitob: rasmdan o'qish jonli holati. */}
                  {book.status === "processing" && book.ocrTotal > 0 && (
                    <span className="mt-0.5 block whitespace-nowrap text-xs text-blue-700">
                      rasmdan {book.ocrPages} / {book.ocrTotal} bet
                    </span>
                  )}
                  {book.truncated && (
                    <span className="mt-0.5 block text-xs text-amber-700">
                      matn qisman o'qildi
                    </span>
                  )}
                </Td>

                <Td className="whitespace-nowrap text-gray-700">
                  {formatDateUz(book.createdAt)}
                  <span className="block text-xs text-gray-500">
                    {[book.uploader?.lastName, book.uploader?.firstName]
                      .filter(Boolean)
                      .join(" ") || "—"}
                  </span>
                </Td>

                <Td align="right" onClick={(event) => event.stopPropagation()}>
                  <div className="flex items-center justify-end gap-1">
                    <Can do="diagnostics.books">
                      {book.status === "failed" && (
                        <button
                          type="button"
                          title="Qayta o'qish"
                          onClick={() => handleReprocess(book)}
                          className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                        >
                          <RefreshCw className="size-4" strokeWidth={1.5} />
                        </button>
                      )}

                      <button
                        type="button"
                        title="Faylni yuklab olish"
                        onClick={() => handleDownload(book)}
                        className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                      >
                        <Download className="size-4" strokeWidth={1.5} />
                      </button>

                      {/* ⚠️ ARXIVLASH — O'CHIRISHDAN FARQLI: manba
                          savollarga ishora qilib qoladi, lekin yangi savol
                          yozishda ishlatilmaydi. */}
                      <button
                        type="button"
                        title={
                          book.isActive ? "Arxivlash" : "Arxivdan qaytarish"
                        }
                        onClick={() => handleArchive(book)}
                        className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                      >
                        {book.isActive ? (
                          <Archive className="size-4" strokeWidth={1.5} />
                        ) : (
                          <ArchiveRestore className="size-4" strokeWidth={1.5} />
                        )}
                      </button>

                      <button
                        type="button"
                        title="O'chirish"
                        onClick={() =>
                          openModal("deleteDiagnosticBook", { book })
                        }
                        className="rounded-lg p-1.5 text-gray-400 transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="size-4" strokeWidth={1.5} />
                      </button>
                    </Can>
                  </div>
                </Td>
              </Tr>
            ))}
          </Table>

          {pagination && (
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              hasNextPage={pagination.hasNextPage}
              hasPrevPage={pagination.hasPrevPage}
              onPageChange={setPage}
            />
          )}
        </>
      )}

      <UploadBookModal />
      <DeleteBookModal />
      <BookPreviewModal />
    </div>
  );
};

export default BooksPage;
