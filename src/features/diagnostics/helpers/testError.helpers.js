/**
 * TEST YIG'ISHDAGI XATONI TO'LIQ KO'RSATISH.
 *
 * ⚠️ `details` NI TASHLAB YUBORMAYDI. Server "birorta savol topilmadi"
 * degan xatoga sababni ham qo'shib yuboradi (`details.warnings`:
 * "AI provayderi javob bermadi — …", "24 ta savol bankda allaqachon bor
 * edi", "tashlangan javoblar — mavzu: 24"), lekin paneldagi `onError`
 * faqat `message` ni ko'rsatardi: admin ekranda "mavzu oralig'ini
 * kengaytiring" degan maslahatni olar, haqiqiy sabab esa faqat Network
 * tabida yoki server logida qolardi — ya'ni tuzatish butunlay noto'g'ri
 * tomonga ketardi.
 *
 * ⚠️ IKKI NUSXA YOZILMAYDI: "Tekshirish" ham, "Testni yaratish" ham shu
 * yerdan o'tadi. Biriga qo'shilgan sabab ikkinchisida tushib qolmasin.
 */

/** Ekranga chiqadigan sabablar soni — qolgani xabarning o'zida aytiladi. */
const MAX_DETAIL_TOASTS = 4;

/**
 * Xatodan odam o'qiydigan sabablar ro'yxatini ajratadi.
 *
 * @param {object} err - axios xatosi
 * @returns {string[]}
 */
export const testErrorDetails = (err) => {
  const details = err?.response?.data?.details ?? {};
  const list = [
    ...(Array.isArray(details.warnings) ? details.warnings : []),
    ...(Array.isArray(details.errors)
      ? details.errors.map((item) =>
          typeof item === "string" ? item : item?.message,
        )
      : []),
  ];
  return list.filter((item) => typeof item === "string" && item.trim());
};

/**
 * Xato xabarini va sabablarini toast qilib chiqaradi.
 *
 * @param {object} toast - sonner `toast`
 * @param {object} err - axios xatosi
 * @param {string} fallback - server xabar bermagan holat uchun matn
 */
export const showTestError = (toast, err, fallback) => {
  toast.error(err?.response?.data?.message || fallback, { duration: 12000 });

  const details = testErrorDetails(err);
  details.slice(0, MAX_DETAIL_TOASTS).forEach((reason) =>
    toast.warning(reason, { duration: 12000 }),
  );
  if (details.length > MAX_DETAIL_TOASTS) {
    toast.warning(
      `Yana ${details.length - MAX_DETAIL_TOASTS} ta sabab bor — batafsili server javobida`,
      { duration: 12000 },
    );
  }
};
