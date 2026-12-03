// TanStack Query
import { useMutation, useQueryClient } from "@tanstack/react-query";

// API
import {
  diagnosticQuestionsAPI,
  diagnosticTestsAPI,
  diagnosticAttemptsAPI,
  diagnosticSettingsAPI,
  diagnosticBooksAPI,
} from "../api/diagnostics.api";

// Keys
import {
  questionKeys,
  testKeys,
  attemptKeys,
  analyticsKeys,
  settingsKeys,
  bookKeys,
} from "./diagnostics.queries";

// ── SAVOLLAR BANKI ───────────────────────────

export const useCreateQuestion = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (formData) =>
      diagnosticQuestionsAPI.create(formData).then((r) => r.data),
    // ⚠️ `questionKeys.all` — statistika va qamrov ham yangilanishi kerak,
    // faqat ro'yxat emas: yangi savol ikkalasidagi raqamni o'zgartiradi.
    onSuccess: () => qc.invalidateQueries({ queryKey: questionKeys.all }),
  });
};

export const useUpdateQuestion = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, formData }) =>
      diagnosticQuestionsAPI.update(id, formData).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: questionKeys.all }),
  });
};

export const useUpdateQuestionStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) =>
      diagnosticQuestionsAPI.updateStatus(id, status).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: questionKeys.all }),
  });
};

export const useBulkQuestionStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ ids, status }) =>
      diagnosticQuestionsAPI.bulkStatus(ids, status).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: questionKeys.all }),
  });
};

export const useDeleteQuestion = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => diagnosticQuestionsAPI.delete(id).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: questionKeys.all }),
  });
};

export const useImportQuestions = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (formData) =>
      diagnosticQuestionsAPI.import(formData).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: questionKeys.all }),
  });
};

// ── TESTLAR ──────────────────────────────────

export const useCreateTest = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => diagnosticTestsAPI.create(data).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: testKeys.all }),
  });
};

/**
 * REJA — "TESTNI YARATISH" DAN OLDINGI TEKSHIRUV.
 *
 * ⚠️ `useMutation`, `useQuery` EMAS: bu `POST` va u ODAM TUGMA BOSGANDA
 * ishlaydi. `useQuery` bo'lsa taqsimot har tahrirlanganda serverga
 * so'rov ketardi (har raqam kiritilganda) — holbuki tekshiruv jadval
 * va kalendarni o'qiydi, ya'ni arzon emas.
 *
 * ⚠️ HECH NARSA YOZMAYDI, shuning uchun kesh ham bekor qilinmaydi.
 */
export const usePreviewTest = () =>
  useMutation({
    mutationFn: (data) => diagnosticTestsAPI.preview(data).then((r) => r.data.data),
  });

/**
 * MAVZU QAMROVI BILAN TEST YIG'ISH (bank + AI).
 *
 * ⚠️ SAVOLLAR BANKI KESHI HAM BEKOR QILINADI: AI qatori bankka YANGI
 * savollar yozadi (`review` holatida) va ular moderatsiya ro'yxatida
 * darhol ko'rinishi kerak — aks holda admin "AI savol yozdi" degan
 * xabarni olib, bankda hech narsa topmasdi.
 */
export const useBuildTest = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => diagnosticTestsAPI.build(data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: testKeys.all });
      qc.invalidateQueries({ queryKey: questionKeys.all });
    },
  });
};

/** HAR O'QUVCHIGA MOSLANGAN TEST — oldindan ko'rish (hech narsa yozmaydi). */
export const usePreviewStudentTest = () =>
  useMutation({
    mutationFn: (data) =>
      diagnosticTestsAPI.previewStudents(data).then((r) => r.data.data),
  });

/**
 * HAR O'QUVCHIGA MOSLANGAN TESTNI YIG'ISH.
 *
 * ⚠️ Savollar banki keshi ham bekor qilinadi (`useBuildTest` bilan AYNI
 * mulohaza): AI qatori bankka YANGI savollar yozadi.
 */
export const useBuildStudentTest = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) =>
      diagnosticTestsAPI.buildStudents(data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: testKeys.all });
      qc.invalidateQueries({ queryKey: questionKeys.all });
    },
  });
};

/**
 * SAVOLLARNI ALMASHTIRISH — bitta, bir nechta yoki hammasi.
 *
 * ⚠️ Ko'rib chiqish ekrani DARHOL qayta o'qiladi: eskirgan ro'yxatdan
 * almashtirilgan savolni qayta almashtirish so'rovi ketardi.
 */
/**
 * TESTGA TUSHMAGAN O'QUVCHILARNI QAYTA TUZISH.
 *
 * ⚠️ `questionKeys` ham yangilanadi: qayta tuzishda AI yangi savol
 * yozishi mumkin va u bankka tushadi.
 */
export const useRetryTestStudents = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, studentIds }) =>
      diagnosticTestsAPI.retryStudents(id, studentIds).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: testKeys.all });
      qc.invalidateQueries({ queryKey: questionKeys.all });
    },
  });
};

export const useRegenerateTestQuestions = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...payload }) =>
      diagnosticTestsAPI.regenerateQuestions(id, payload).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: testKeys.all });
      qc.invalidateQueries({ queryKey: questionKeys.all });
    },
  });
};

/**
 * TESTNI TASDIQLASH (`diagnostics.publish`).
 *
 * ⚠️ Tasdiq savollarni ham tasdiqlaydi — bank keshi bekor qilinadi.
 */
export const useApproveTest = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, note }) =>
      diagnosticTestsAPI.approveTest(id, note).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: testKeys.all });
      qc.invalidateQueries({ queryKey: questionKeys.all });
    },
  });
};

/** TASDIQNI BEKOR QILISH — sabab majburiy (`diagnostics.publish`). */
export const useRejectTest = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, note }) =>
      diagnosticTestsAPI.rejectTest(id, note).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: testKeys.all }),
  });
};

/** AI yozgan savollarni ommaviy tasdiqlash — testni nashrga tayyorlaydi. */
export const useApproveTestQuestions = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) =>
      diagnosticTestsAPI.approveQuestions(id).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: testKeys.all });
      qc.invalidateQueries({ queryKey: questionKeys.all });
    },
  });
};

export const useUpdateTest = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) =>
      diagnosticTestsAPI.update(id, data).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: testKeys.all }),
  });
};

export const useUpdateTestStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) =>
      diagnosticTestsAPI.updateStatus(id, status).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: testKeys.all }),
  });
};

export const useDeleteTest = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => diagnosticTestsAPI.delete(id).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: testKeys.all }),
  });
};

// ── URINISHLAR ───────────────────────────────

export const useDeleteAttempt = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => diagnosticAttemptsAPI.delete(id).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: attemptKeys.all });
      // Urinish o'chirilsa tahlil raqamlari ham o'zgaradi.
      qc.invalidateQueries({ queryKey: analyticsKeys.all });
    },
  });
};

/** AI tahlilini qayta so'rash. */
export const useAnalyzeAttempt = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, kinds }) =>
      diagnosticAttemptsAPI.analyze(id, kinds).then((r) => r.data),
    // Javob "so'raldi" degani — natijani polling olib keladi.
    onSuccess: (_data, { id }) =>
      qc.invalidateQueries({ queryKey: attemptKeys.insights(id) }),
  });
};

/** "Nega xato?" — bitta savolni tushuntirish (natija keshlanadi). */
export const useExplainAnswer = () =>
  useMutation({
    mutationFn: ({ attemptId, questionId }) =>
      diagnosticAttemptsAPI.explain(attemptId, questionId).then((r) => r.data.data),
  });

// ── TEST TOPSHIRISH ──────────────────────────

export const useStartAttempt = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => diagnosticAttemptsAPI.start(data).then((r) => r.data.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: attemptKeys.mine() });
      qc.invalidateQueries({ queryKey: testKeys.mine() });
    },
  });
};

export const useSaveAnswer = () =>
  useMutation({
    mutationFn: ({ attemptId, questionId, data }) =>
      diagnosticAttemptsAPI
        .saveAnswer(attemptId, questionId, data)
        .then((r) => r.data.data),
  });

export const useSubmitAttempt = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ attemptId, data }) =>
      diagnosticAttemptsAPI.submit(attemptId, data).then((r) => r.data.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: attemptKeys.all });
      qc.invalidateQueries({ queryKey: testKeys.mine() });
      qc.invalidateQueries({ queryKey: analyticsKeys.all });
    },
  });
};

// ── SOZLAMALAR ───────────────────────────────

export const useUpdateDiagnosticSettings = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => diagnosticSettingsAPI.update(data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: settingsKeys.all });
      // Chegaralar o'zgardi — tahlil kesimlari qayta hisoblanadi.
      qc.invalidateQueries({ queryKey: analyticsKeys.all });
    },
  });
};

// ── KITOB VA TEST MANBALARI ──────────────────

/**
 * ⚠️ `questionKeys` HAM YANGILANADI: manba o'zgarishi savollar
 * ro'yxatidagi "qaysi kitobdan" ustuniga ta'sir qiladi (o'chirilganda esa
 * iz uziladi).
 */
const invalidateBooks = (qc) => {
  qc.invalidateQueries({ queryKey: bookKeys.all });
  qc.invalidateQueries({ queryKey: questionKeys.all });
};

export const useUploadBook = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ formData, onUploadProgress }) =>
      diagnosticBooksAPI.upload(formData, { onUploadProgress }).then((r) => r.data),
    onSuccess: () => invalidateBooks(qc),
  });
};

export const useUpdateBook = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) =>
      diagnosticBooksAPI.update(id, data).then((r) => r.data),
    onSuccess: () => invalidateBooks(qc),
  });
};

export const useReprocessBook = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => diagnosticBooksAPI.reprocess(id).then((r) => r.data),
    onSuccess: () => invalidateBooks(qc),
  });
};

export const useDeleteBook = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => diagnosticBooksAPI.delete(id).then((r) => r.data),
    onSuccess: () => invalidateBooks(qc),
  });
};
