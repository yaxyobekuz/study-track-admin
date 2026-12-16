import http from "@/shared/api/http";

/**
 * TUG'ILGAN KUN — odamning O'Z tabrigi.
 *
 * Ruxsat kaliti yo'q: id serverda tokendan olinadi. "Bugun tug'ilgan
 * kunimi" ni ham SERVER hal qiladi (Toshkent kuni) — brauzer soatiga
 * qaralmaydi.
 */
export const birthdayAPI = {
  /** `{ isBirthday, hasBirthDate, greeting? }` */
  getMy: () => http.get("/birthdays/my"),
};
