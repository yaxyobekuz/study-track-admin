/**
 * TUG'ILGAN KUN KARTASI — bezak ma'lumoti.
 *
 * Konfetti tasodifiy EMAS, qotirilgan: har chizishda joyi o'zgarsa, kartani
 * qayta chizish (masalan, so'rov yangilanganda) konfettini "sakratib"
 * yuborardi.
 */

const CONFETTI_COLORS = ["#fde047", "#ffffff", "#67e8f9", "#86efac", "#fda4af", "#c4b5fd"];

export const BIRTHDAY_CONFETTI = [
  { left: "3%", delay: "0s", duration: "5.2s", w: 8, h: 8 },
  { left: "9%", delay: "1.4s", duration: "6.1s", w: 6, h: 12 },
  { left: "15%", delay: "0.6s", duration: "4.8s", w: 7, h: 7 },
  { left: "22%", delay: "2.2s", duration: "5.6s", w: 5, h: 10 },
  { left: "28%", delay: "0.9s", duration: "6.4s", w: 8, h: 8 },
  { left: "35%", delay: "3.1s", duration: "5s", w: 6, h: 12 },
  { left: "41%", delay: "1.8s", duration: "5.8s", w: 7, h: 7 },
  { left: "48%", delay: "0.3s", duration: "6.6s", w: 5, h: 10 },
  { left: "54%", delay: "2.6s", duration: "4.9s", w: 8, h: 8 },
  { left: "60%", delay: "1.1s", duration: "5.4s", w: 6, h: 12 },
  { left: "66%", delay: "3.4s", duration: "6.2s", w: 7, h: 7 },
  { left: "72%", delay: "0.5s", duration: "5.1s", w: 5, h: 10 },
  { left: "78%", delay: "2s", duration: "6s", w: 8, h: 8 },
  { left: "84%", delay: "1.6s", duration: "4.7s", w: 6, h: 12 },
  { left: "90%", delay: "2.9s", duration: "5.7s", w: 7, h: 7 },
  { left: "96%", delay: "0.8s", duration: "6.3s", w: 5, h: 10 },
].map((piece, i) => ({ ...piece, color: CONFETTI_COLORS[i % CONFETTI_COLORS.length] }));

/** O'ng burchakda suzib turadigan bezaklar. */
export const BIRTHDAY_BALLOONS = [
  { emoji: "🎈", delay: "0s" },
  { emoji: "🎁", delay: "0.8s" },
  { emoji: "🎈", delay: "1.6s" },
];
