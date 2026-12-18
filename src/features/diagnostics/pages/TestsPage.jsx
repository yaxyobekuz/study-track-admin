// React
import { useMemo, useState } from "react";

// Router
import { useOutletContext, useNavigate, useSearchParams } from "react-router-dom";
import { createPortal } from "react-dom";

// TanStack Query
import { useQuery } from "@tanstack/react-query";

// Toast
import { toast } from "sonner";

// Icons
import {
  Edit,
  Trash2,
  ClipboardList,
  Plus,
  Rocket,
  CalendarClock,
  Archive,
  Undo2,
  BadgeCheck,
  ScanSearch,
} from "lucide-react";

// Components
import Card from "@/shared/components/ui/Card";
import Button from "@/shared/components/ui/button/Button";
import Table, { Td, Tr } from "@/shared/components/ui/Table";
import EmptyState from "@/shared/components/ui/EmptyState";
import Pagination from "@/shared/components/ui/Pagination";
import SelectField from "@/shared/components/ui/select/SelectField";
import InputField from "@/shared/components/ui/input/InputField";
import Can from "@/shared/components/guards/Can";
import ConfirmPopover from "@/shared/components/ui/ConfirmPopover";
import { showTestError } from "../helpers/testError.helpers";
import { Badge } from "../components/ToneBadge";
import TestBuilder from "../components/TestBuilder";
import TestFormModal from "../components/TestFormModal";
import DeleteTestModal from "../components/DeleteTestModal";

// Hooks
import useModal from "@/shared/hooks/useModal";
import useDebounce from "@/shared/hooks/useDebounce";
import { classesQueries } from "@/features/classes/queries/classes.queries";
import { useSubjects } from "@/features/subjects/queries/subjects.queries";

// Queries
import { testQueries } from "../queries/diagnostics.queries";
import {
  useBuildTest,
  useBuildStudentTest,
  useApproveTestQuestions,
  useUpdateTestStatus,
} from "../queries/diagnostics.mutations";

// Data
import {
  TEST_STATUSES,
  TEST_STATUS_LABELS,
  TEST_STATUS_BADGE,
  TEST_STATUS_TRANSITIONS,
  MODE_LABELS,
  LEVEL_LABELS,
} from "../data/diagnostics.data";

// Utils
import { formatDateUz } from "@/shared/utils/date.utils";
import { cn } from "@/shared/utils/cn";

/**
 * DIAGNOSTIKA TESTLARI.
 *
 * ⚠️ NASHR QILISHDA SERVER BANKNI TEKSHIRADI: mos savol yetmasa test
 * "faol" bo'lmaydi va sabab shu yerda ko'rsatiladi. Muammo o'quvchining
 * oldida emas, testni tuzayotgan odam oldida chiqishi kerak.
 */
/**
 * HOLAT TABLARI.
 *
 * ⚠️ `scheduled` — "Rejalashtirilgan": sanasi kelmagan test. `active`
 * — hozir ochiq. `archived` — yopilgan. `draft` ataylab YO'Q:
 * yaratilgan test darhol `draft` bo'ladi va u ro'yxatda "Barchasi"
 * ostida ko'rinadi; alohida tab qo'shilsa, foydalanuvchi uni "faol
 * test" deb o'ylardi.
 */
const STATUS_TABS = [
  { value: "", label: "Barchasi" },
  { value: "scheduled", label: "Rejalashtirilgan" },
  { value: "active", label: "Faol" },
  { value: "archived", label: "Tugallangan" },
];

/**
 * HOLATNI O'ZGARTIRISH AMALLARI.
 *
 * ⚠️ RO'YXAT SERVERNIKI BILAN AYNI (`STATUS_TRANSITIONS`,
 * `diagnosticTest.service.js`). Bu yerda kengroq ro'yxat ko'rsatilsa,
 * foydalanuvchi tugmani bosib "bu holatga o'tib bo'lmaydi" degan xatoni
 * olardi — ya'ni panel imkonsiz ishni taklif qilardi.
 *
 * ⚠️ NASHR QILISH TUGMASI ILGARI UMUMAN YO'Q EDI: server tomonida to'liq
 * `updateTestStatus` bo'lsa ham, panel uni hech qachon chaqirmasdi.
 * Natijada yaratilgan test abadiy `draft` bo'lib qolar va o'quvchiga
 * HECH QACHON ko'rinmasdi — testlar bo'limining butun mohiyati shu
 * bitta tugmaga bog'liq edi.
 */
const STATUS_ACTIONS = {
  active: {
    icon: Rocket,
    tooltip: "Nashr qilish",
    title: "Test nashr qilinsinmi?",
    description:
      "Test darhol faol bo'ladi va o'quvchilar ro'yxatida ko'rinadi. Bankda yetarli savol bo'lmasa server nashrni to'xtatadi.",
    confirmLabel: "Nashr qilish",
    className: "text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50",
  },
  scheduled: {
    icon: CalendarClock,
    tooltip: "Rejaga qo'yish",
    title: "Test rejaga qo'yilsinmi?",
    description:
      "Test belgilangan sanada avtomatik ochiladi. Sana ko'rsatilmagan bo'lsa avval uni tahrirlashdan kiriting.",
    confirmLabel: "Rejaga qo'yish",
    className: "text-blue-600 hover:border-blue-200 hover:bg-blue-50",
  },
  archived: {
    icon: Archive,
    tooltip: "Yopish",
    title: "Test yopilsinmi?",
    description:
      "Test o'quvchilar ro'yxatidan chiqadi. Topshirilgan urinishlar va natijalar saqlanib qoladi.",
    confirmLabel: "Yopish",
    className: "text-amber-600 hover:border-amber-200 hover:bg-amber-50",
  },
  draft: {
    icon: Undo2,
    tooltip: "Qoralamaga qaytarish",
    title: "Qoralamaga qaytarilsinmi?",
    description:
      "Test o'quvchilardan yopiladi va qaytadan tahrirlash mumkin bo'ladi.",
    confirmLabel: "Qaytarish",
    className: "text-gray-600 hover:border-gray-300 hover:bg-gray-50",
  },
};

const TestsPage = () => {
  const { filterSlot } = useOutletContext();
  /**
   * ⚠️ YARATISH ALOHIDA REJIM (`?yangi=1`), ro'yxat ustidagi doimiy forma
   * EMAS (2026-12-19). Ilgari to'rt qadamli forma har doim ochiq turib,
   * mavjud testlar ro'yxatini sahifaning eng pastiga surardi, tepadagi
   * filtrlar esa pastdagi ro'yxatga tegishli ekani ko'rinmasdi. Manzilda
   * turgani uchun sahifa yangilansa ham, havola yuborilsa ham shu rejim
   * ochiladi.
   */
  const [searchParams, setSearchParams] = useSearchParams();
  const creating = searchParams.get("yangi") === "1";
  const setCreating = (value) =>
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set("yangi", "1");
        else next.delete("yangi");
        return next;
      },
      { replace: !value },
    );
  const { openModal } = useModal();

  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ search: "", status: "", subjectId: "" });
  const debouncedSearch = useDebounce(filters.search, 400);

  const params = useMemo(
    () => ({
      page,
      limit: 12,
      search: debouncedSearch,
      status: filters.status,
      subjectId: filters.subjectId,
    }),
    [page, debouncedSearch, filters.status, filters.subjectId],
  );

  const { data, isLoading } = useQuery(testQueries.list(params));
  const { data: subjects = [] } = useSubjects();
  const { data: classes = [] } = useQuery(classesQueries.list());
  const navigate = useNavigate();
  const { mutate: buildTest, isPending: isCreatingClass } = useBuildTest();
  const { mutate: buildStudentTest, isPending: isCreatingStudents } =
    useBuildStudentTest();
  const isCreating = isCreatingClass || isCreatingStudents;
  const { mutate: approveQuestions, isPending: isApproving } =
    useApproveTestQuestions();
  const { mutate: updateStatus } = useUpdateTestStatus();

  /**
   * ⚠️ SERVER RAD ETSA SABAB KO'RSATILADI. Nashr paytida bank
   * tekshiriladi ("mos savol yetarli emas") — bu xabar aynan testni
   * tuzayotgan odamga kerak, o'quvchiga emas.
   */
  const handleStatus = (test, status) =>
    updateStatus(
      { id: test.id, status },
      {
        onSuccess: () => toast.success(`"${test.title}" — holat yangilandi`),
        onError: (err) =>
          toast.error(err.response?.data?.message || "Holat o'zgarmadi"),
      },
    );

  /**
   * ⚠️ OGOHLANTIRISHLAR XATO EMAS — test YARATILDI, faqat bankda
   * so'ralgancha savol topilmadi. Ularni xato deb ko'rsatish
   * o'qituvchini "test yaratilmadi" deb o'ylashga majbur qilardi.
   */
  const handleBuild = ({ perStudent, ...payload }, { onDone } = {}) => {
    /**
     * ⚠️ IKKI YO'L, BITTA ISHLOVCHI (2026-11-12): rejim bo'yicha boshqa
     * endpoint, lekin natija bilan ishlash qoidasi AYNI (ogohlantirishlar
     * xato emas, tasdiq kerakligi aytiladi). Ikki nusxa bo'lsa, biriga
     * qo'shilgan xabar ikkinchisida tushib qolardi.
     */
    const mutate = perStudent ? buildStudentTest : buildTest;

    return mutate(payload, {
      onSuccess: (res) => {
        const data = res?.data ?? {};
        const warnings = data.warnings ?? [];

        if (perStudent) {
          const totals = data.totals ?? {};
          toast.success(
            `Test yaratildi — ${totals.ready ?? 0} o'quvchiga, ` +
              `${totals.uniqueQuestions ?? 0} noyob savol`,
          );
          // ⚠️ KIMGA TEST TUSHMAGANI JIM QOLMAYDI: "25 tadan 24 tasi"
          // degan holat normal, lekin aytilishi shart.
          if (totals.failed) {
            toast.warning(
              `${totals.failed} o'quvchiga test tushmadi — "Ko'rib chiqish" ` +
                `ekranida sababi ko'rinadi`,
              { duration: 10000 },
            );
          }
        } else {
          toast.success(
            `Test yaratildi — ${data.questionCount ?? 0} ta savol tanlandi`,
          );
        }

        /**
         * ⚠️ AI YOZGAN SAVOL AVTOMAT TASDIQLANMAYDI. Test qoralama
         * bo'lib qoladi va bu xabar aynan shuni aytadi — aks holda
         * admin testni nashr qilmoqchi bo'lganda "nega ochilmayapti"
         * degan savol bilan qolardi.
         */
        if (data.pendingApproval) {
          toast.warning(
            `${data.pendingApproval} ta savolni ko'rib chiqib tasdiqlang — test shundan keyin nashr qilinadi`,
            { duration: 10000 },
          );
        }
        if (data.generated?.written) {
          toast.info(`AI ${data.generated.written} ta savol yozdi (bankka qo'shildi)`);
        }

        warnings.forEach((w) => toast.warning(w, { duration: 8000 }));
        onDone?.();

        // ⚠️ KO'RIB CHIQISH EKRANIGA O'TILADI: tasdiqsiz test chiqmaydi,
        // ya'ni yaratishdan keyingi KEYINGI qadam aynan shu. Usiz admin
        // "test yaratildi" degan xabarni olib, uni qayerdan chiqarishini
        // qidirib yurardi.
        if (data.id) navigate(`/diagnostics/tests/${data.id}/review`);
      },
      /**
       * ⚠️ SABAB HAM KO'RSATILADI (`showTestError`): server xatoga
       * sabablar ro'yxatini qo'shib yuboradi va ilgari u shu yerda
       * tashlab yuborilardi — ekranda faqat "mavzu oralig'ini
       * kengaytiring" turar, haqiqiy sabab esa ko'rinmasdi.
       */
      onError: (err) => showTestError(toast, err, "Test yaratilmadi"),
    });
  };

  /** AI yozgan savollarni ommaviy tasdiqlash (`diagnostics.moderate`). */
  const handleApprove = (test) =>
    approveQuestions(test.id, {
      onSuccess: (res) => {
        toast.success(res?.message || "Savollar tasdiqlandi");
        (res?.data?.skipped ?? []).forEach((item) =>
          toast.warning(`${item.code}: ${item.reason}`, { duration: 8000 }),
        );
      },
      onError: (err) =>
        toast.error(err.response?.data?.message || "Tasdiqlab bo'lmadi"),
    });

  const rows = data?.data ?? [];
  const pagination = data?.pagination;

  const setFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  return (
    <div className="space-y-4">
      {filterSlot &&
        !creating &&
        createPortal(
          <>
            <div className="w-[190px]">
              <InputField
                type="search"
                name="search"
                label="Qidiruv"
                placeholder="Test nomi"
                value={filters.search}
                onChange={(e) => setFilter("search", e.target.value)}
              />
            </div>
            <div className="w-[150px]">
              <SelectField
                name="subjectId"
                label="Fan"
                value={filters.subjectId}
                options={[
                  { value: "", label: "Barcha fanlar" },
                  ...subjects.map((s) => ({ value: s.id, label: s.name })),
                ]}
                onChange={(value) => setFilter("subjectId", value)}
              />
            </div>
            <div className="w-[150px]">
              <SelectField
                name="status"
                label="Holati"
                value={filters.status}
                options={[
                  { value: "", label: "Barchasi" },
                  ...TEST_STATUSES.map((s) => ({ value: s.value, label: s.label })),
                ]}
                onChange={(value) => setFilter("status", value)}
              />
            </div>
          </>,
          filterSlot,
        )}

      {creating ? (
        <Can do="diagnostics.create">
          <TestBuilder
            classes={classes}
            isPending={isCreating}
            onBuild={handleBuild}
            onCancel={() => setCreating(false)}
          />
        </Can>
      ) : (
        <>
          {/* ── MAVJUD TESTLAR ─────────────────── */}
          <Card className="!p-0">
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 xs:p-5">
              <h2 className="font-semibold text-gray-900">Testlar</h2>

              {/* Qidiruv yuqoridagi filtrlar qatorida — ikkinchi nusxa olib tashlandi. */}
            <Can do="diagnostics.create">
              <Button className="px-4" onClick={() => setCreating(true)}>
                <Plus className="mr-2 size-4" strokeWidth={2} />
                Yangi test
              </Button>
            </Can>
            </div>

            {/* ⚠️ HOLAT TABLARI — filtr emas, KO'RINISH. Ular server
                filtriga bog'langan, ya'ni "Faol" tanlansa sahifalash ham
                faqat faol testlar bo'yicha ishlaydi; mijozda filtrlansa
                ikkinchi sahifada tab bo'shab qolardi. */}
            <div className="flex flex-wrap gap-2 px-4 pb-4 xs:px-5">
              {STATUS_TABS.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setFilter("status", tab.value)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                    filters.status === tab.value
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {isLoading ? (
              <p className="py-10 text-center text-gray-400">Yuklanmoqda…</p>
            ) : rows.length === 0 ? (
              <EmptyState
                icon={ClipboardList}
                title="Test topilmadi"
                description="“Yangi test” tugmasi orqali test yarating — u sinfga biriktiriladi va o'quvchilar panelida ko'rinadi."
              />
            ) : (
              <>
                <Table
                  columns={[
                    "Test nomi",
                    "Sinf",
                    "Fan (baza sinfi)",
                    { label: "Savollar", align: "right" },
                    "Sana",
                    "Vaqt",
                    "Holati",
                    { label: "Amallar", align: "center" },
                  ]}
                >
                  {rows.map((test) => (
                    <Tr key={test.id}>
                      <Td className="font-medium text-gray-900">{test.title}</Td>

                      <Td className="text-gray-500">
                        {(test.classes || []).map((c) => c.name).join(", ") || "—"}
                      </Td>

                      {/* ⚠️ FAN YORLIQLARI SERVERDAN keladi ("Matematika
                          (7-sinf)"): panel va Excel bir xil matn
                          ko'rsatishi uchun. Taqsimoti yo'q eski testda
                          testning o'z fani ko'rsatiladi. */}
                      <Td nowrap={false} className="max-w-[320px]">
                        <span className="flex flex-wrap gap-1.5">
                          {test.blueprintLabels?.length ? (
                            test.blueprintLabels.map((b, i) => (
                              <Badge
                                key={`${b.subjectId}-${i}`}
                                className="bg-blue-50 text-blue-700 ring-blue-200"
                              >
                                {b.label}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-gray-500">
                              {test.subject?.name || "Aralash"}
                            </span>
                          )}
                        </span>
                      </Td>

                      <Td align="right" className="tabular-nums text-gray-700">
                        {test.questionCount}
                        {/* ⚠️ TASDIQLANMAGAN SAVOL RO'YXATDA KO'RINADI:
                            test nega nashr qilinmayotgani shundan ma'lum
                            bo'ladi, tugmani bosib xato olgandan keyin emas. */}
                        {test.pendingApproval > 0 && (
                          <span
                            className="ml-1.5 inline-flex rounded-md bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200"
                            title={`${test.pendingApproval} ta savol tasdiqlanmagan`}
                          >
                            {test.pendingApproval} ko'rikda
                          </span>
                        )}
                      </Td>

                      <Td className="whitespace-nowrap text-gray-500">
                        {test.availableFrom
                          ? formatDateUz(test.availableFrom)
                          : formatDateUz(test.createdAt)}
                      </Td>

                      <Td className="whitespace-nowrap text-gray-500">
                        {test.durationMin} daqiqa
                      </Td>

                      <Td>
                        <Badge className={TEST_STATUS_BADGE[test.status]}>
                          {TEST_STATUS_LABELS[test.status]}
                        </Badge>
                      </Td>

                      <Td align="center">
                        <span className="inline-flex gap-1.5">
                          {/* KO'RIB CHIQISH VA TASDIQLASH — har doim ochiq.
                              ⚠️ Tasdiqsiz test chiqarilmaydi (2026-11-12),
                              ya'ni bu yo'l testning KEYINGI qadami: ekranda
                              har o'quvchining savollari, to'g'ri javoblari
                              va almashtirish tugmasi turadi. */}
                          <button
                            type="button"
                            title={
                              test.approvedAt
                                ? "Testni ko'rib chiqish"
                                : "Ko'rib chiqish va tasdiqlash"
                            }
                            onClick={() =>
                              navigate(`/diagnostics/tests/${test.id}/review`)
                            }
                            className={cn(
                              "rounded-lg border p-1.5 transition-colors",
                              test.approvedAt
                                ? "border-gray-200 text-gray-500 hover:bg-gray-50"
                                : "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100",
                            )}
                          >
                            <ScanSearch className="size-4" strokeWidth={1.5} />
                          </button>

                          {/* ⚠️ TASDIQLASH ALOHIDA RUXSAT (`moderate`):
                              savol yozish huquqi uni o'zi tasdiqlash
                              huquqini bermaydi — bank sifati aynan shu
                              ikki qadamning ajratilganidan kelib chiqadi. */}
                          {test.pendingApproval > 0 && (
                            <Can do="diagnostics.moderate">
                              <ConfirmPopover
                                tooltip="Savollarni tasdiqlash"
                                title={`${test.pendingApproval} ta savolni tasdiqlash`}
                                description="Savollar ko'rib chiqilgan bo'lsa tasdiqlang — shundan keyin test nashr qilinadi."
                                confirmLabel="Tasdiqlash"
                                onConfirm={() => handleApprove(test)}
                              >
                                <button
                                  type="button"
                                  disabled={isApproving}
                                  className="rounded-lg border border-gray-200 p-1.5 text-emerald-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 disabled:opacity-50"
                                >
                                  <BadgeCheck className="size-4" strokeWidth={1.5} />
                                </button>
                              </ConfirmPopover>
                            </Can>
                          )}

                          <Can do="diagnostics.update">
                            {(TEST_STATUS_TRANSITIONS[test.status] || []).map(
                              (next) => {
                                const action = STATUS_ACTIONS[next];
                                if (!action) return null;
                                const Icon = action.icon;
                                return (
                                  <ConfirmPopover
                                    key={next}
                                    tooltip={action.tooltip}
                                    title={action.title}
                                    description={action.description}
                                    confirmLabel={action.confirmLabel}
                                    onConfirm={() => handleStatus(test, next)}
                                  >
                                    <button
                                      type="button"
                                      className={cn(
                                        "rounded-lg border border-gray-200 p-1.5 transition-colors",
                                        action.className,
                                      )}
                                    >
                                      <Icon className="size-4" strokeWidth={1.5} />
                                    </button>
                                  </ConfirmPopover>
                                );
                              },
                            )}
                          </Can>
                          <Can do="diagnostics.update">
                            <button
                              type="button"
                              title="Tahrirlash"
                              onClick={() => openModal("diagnosticTest", { test })}
                              className="rounded-lg border border-gray-200 p-1.5 text-gray-500 transition-colors hover:border-gray-300 hover:bg-gray-50"
                            >
                              <Edit className="size-4" strokeWidth={1.5} />
                            </button>
                          </Can>
                          <Can do="diagnostics.delete">
                            <button
                              type="button"
                              title="O'chirish"
                              onClick={() =>
                                openModal("deleteDiagnosticTest", { test })
                              }
                              className="rounded-lg border border-gray-200 p-1.5 text-rose-600 transition-colors hover:border-rose-200 hover:bg-rose-50"
                            >
                              <Trash2 className="size-4" strokeWidth={1.5} />
                            </button>
                          </Can>
                        </span>
                      </Td>
                    </Tr>
                  ))}
                </Table>

                {pagination && pagination.totalPages > 1 && (
                  <div className="p-4 xs:p-5">
                    <Pagination
                      currentPage={pagination.page}
                      totalPages={pagination.totalPages}
                      hasNextPage={pagination.hasNextPage}
                      hasPrevPage={pagination.hasPrevPage}
                      onPageChange={setPage}
                    />
                  </div>
                )}
              </>
            )}
          </Card>
        </>
      )}

      <TestFormModal />
      <DeleteTestModal />
    </div>
  );
};

export default TestsPage;
