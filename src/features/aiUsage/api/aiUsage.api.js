// API
import http from "@/shared/api/http";

/** AI XARAJATI — faqat tizim egasi (server `requirePrimaryOwner`). */
export const aiUsageAPI = {
  getReport: (params) => http.get("/ai-usage", { params }),
};
