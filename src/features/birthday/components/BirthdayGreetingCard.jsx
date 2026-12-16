// TanStack Query
import { useQuery } from "@tanstack/react-query";

// Queries
import { birthdayQueries } from "../queries/birthday.queries";

// Data
import { BIRTHDAY_BALLOONS, BIRTHDAY_CONFETTI } from "../data/birthday.data";

// Styles
import "../styles/birthday.css";

/**
 * TUG'ILGAN KUN TABRIGI — bosh sahifa va profil tepasida.
 *
 * Faqat odamning O'Z tug'ilgan kunida chiziladi, qolgan kunlarda hech narsa
 * qaytarmaydi (joy ham egallamaydi). Tabrik MATNI serverdan keladi
 * (`helpers/birthday.helpers.js`) — bot ertalab yuborgan xabar bilan AYNI
 * tilaklar: panelda bir narsa, Telegramda boshqa narsa yozilmasin.
 *
 * Yopish tugmasi ATAYLAB yo'q: tabrik kun bo'yi turishi kerak (talab).
 *
 * @param {{ className?: string }} props
 */
const BirthdayGreetingCard = ({ className = "" }) => {
  const { data } = useQuery(birthdayQueries.my());

  if (!data?.isBirthday || !data.greeting) return null;

  const { title, message, wishesTitle, wishes = [], closing, age } = data.greeting;

  return (
    <section
      aria-label="Tug'ilgan kun tabrigi"
      className={`birthday-card relative overflow-hidden rounded-2xl p-5 text-white shadow-lg sm:p-7 ${className}`}
    >
      {/* Yorug'lik dog'lari va yiqilayotgan konfetti — faqat bezak */}
      <div aria-hidden className="birthday-shine pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {BIRTHDAY_CONFETTI.map((piece, i) => (
          <span
            key={i}
            className="birthday-confetti"
            style={{
              left: piece.left,
              width: piece.w,
              height: piece.h,
              background: piece.color,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
            }}
          />
        ))}
      </div>

      {/* Sharlar — tor ekranda matnga tegmasligi uchun yashirin */}
      <div aria-hidden className="pointer-events-none absolute right-4 top-3 hidden gap-1.5 text-3xl sm:flex">
        {BIRTHDAY_BALLOONS.map((item, i) => (
          <span key={i} className="birthday-float" style={{ animationDelay: item.delay }}>
            {item.emoji}
          </span>
        ))}
      </div>

      {/* Sarlavha */}
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:pr-32">
        <span aria-hidden className="birthday-cake shrink-0 text-6xl leading-none sm:text-7xl">
          🎂
        </span>

        <div className="space-y-2">
          {age && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              🎈 {age} yosh
            </span>
          )}

          <h2 className="text-2xl font-extrabold leading-tight drop-shadow-sm sm:text-3xl">
            {title}
          </h2>

          <p className="text-sm text-white/90 sm:text-base">{message}</p>
        </div>
      </div>

      {/* Tilaklar */}
      <div className="relative mt-5">
        <p className="mb-2 text-sm font-semibold text-white/90">{wishesTitle}</p>

        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {wishes.map((wish) => (
            <li
              key={wish.text}
              className="flex items-center gap-2.5 rounded-xl bg-white/15 px-3 py-2.5 text-sm font-medium backdrop-blur-sm"
            >
              <span aria-hidden className="text-lg leading-none">
                {wish.icon}
              </span>
              {wish.text}
            </li>
          ))}
        </ul>

        <p className="mt-4 text-base font-bold sm:text-lg">{closing}</p>
      </div>
    </section>
  );
};

export default BirthdayGreetingCard;
