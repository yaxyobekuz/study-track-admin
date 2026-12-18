// React
import { useMemo, useState } from "react";

// TanStack Query
import { useQuery } from "@tanstack/react-query";

// Icons
import { AlertTriangle, Bot, Coins, Hash, Lock, Sparkles } from "lucide-react";

// Recharts
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// Components
import Card from "@/shared/components/ui/Card";
import EmptyState from "@/shared/components/ui/EmptyState";

// Hooks
import usePermissions from "@/shared/hooks/usePermissions";

// Queries
import { aiUsageQueries } from "../queries/aiUsage.queries";

// Data
import { DEFAULT_PERIOD, PERIODS, PROVIDER_LABELS, featureLabel } from "../data/aiUsage.data";

// Utils
import { cn } from "@/shared/utils/cn";
import { formatDateUz, todayInputValue } from "@/shared/utils/date.utils";

/** `YYYY-MM-DD` dan `days` kun oldingi kun (faqat API parametri, ekranga chiqmaydi). */
const shiftDay = (isoDay, days) => {
  const date = new Date(`${isoDay}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

/** 12345 → "12 345" (locale'ga bog'liq emas). */
const formatCount = (value) =>
  String(Math.round(Number(value) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/**
 * USD — kichik summalar ham ko'rinsin: $0.0042 "0.00" bo'lib yo'qolmaydi.
 * ⚠️ Narx noma'lum bo'lsa "—", 0 EMAS (server `null` qaytaradi).
 */
const formatUsd = (value) => {
  if (value == null) return "—";
  const n = Number(value) || 0;
  if (n === 0) return "$0";
  return n < 1 ? `$${n.toFixed(4)}` : `$${n.toFixed(2)}`;
};

const percent = (part, total) => (total > 0 ? Math.round((part / total) * 100) : 0);

/**
 * AI XARAJATI (`/ai-usage`) — faqat tizim egasi.
 *
 * Har AI so'rovi serverda jurnalga yoziladi (token, provayder, filial).
 * Narx TAXMINIY: tokenlar × `AI_PRICES`. Aniq summa — provayder hisob
 * varag'ida; bu sahifa "qaysi bo'lim qancha yeyapti" degan savolga javob.
 */
const AiUsagePage = () => {
  const { isOwner } = usePermissions();

  if (!isOwner) {
    return (
      <Card className="p-0 xs:p-0">
        <EmptyState
          icon={Lock}
          title="Faqat tizim egasi uchun"
          description="AI xarajati hisobotini faqat tizim egasi ko'ra oladi."
        />
      </Card>
    );
  }

  return <UsageReport />;
};

const UsageReport = () => {
  const [period, setPeriod] = useState(DEFAULT_PERIOD);
  const range = useMemo(() => {
    const to = todayInputValue();
    return { from: shiftDay(to, -(period - 1)), to };
  }, [period]);

  const { data, isLoading, isError } = useQuery(aiUsageQueries.report(range));
  const totals = data?.totals;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">AI xarajati</h1>
          <p className="text-sm text-gray-500">
            {data
              ? `${formatDateUz(data.from)} — ${formatDateUz(data.to)}`
              : "Barcha AI so'rovlari: bo'limlar, modellar va filiallar kesimida"}
          </p>
        </div>

        <div className="flex rounded-xl bg-gray-100 p-1">
          {PERIODS.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPeriod(p.value)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                period === p.value ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-800",
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {isError ? (
        <Card>
          <EmptyState icon={AlertTriangle} title="Hisobotni yuklab bo'lmadi" />
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard
              icon={Coins}
              label="Taxminiy xarajat"
              value={totals ? formatUsd(totals.costUsd) : "…"}
              hint={
                totals?.unpricedTokens
                  ? `+ ${formatCount(totals.unpricedTokens)} narxsiz token`
                  : "tokenlar × narx jadvali"
              }
            />
            <StatCard icon={Hash} label="So'rovlar" value={totals ? formatCount(totals.requests) : "…"} />
            <StatCard
              icon={Sparkles}
              label="Tokenlar"
              value={totals ? formatCount(totals.promptTokens + totals.completionTokens) : "…"}
              hint={
                totals
                  ? `${formatCount(totals.promptTokens)} kirish · ${formatCount(totals.completionTokens)} chiqish`
                  : null
              }
            />
            <StatCard
              icon={AlertTriangle}
              label="Muvaffaqiyatsiz"
              value={totals ? `${percent(totals.failed, totals.requests)}%` : "…"}
              hint={totals ? `${formatCount(totals.failed)} ta so'rov` : null}
              tone={totals && percent(totals.failed, totals.requests) >= 10 ? "warn" : null}
            />
          </div>

          <Card title="Kunlar bo'yicha">
            {isLoading ? (
              <div className="h-64 animate-pulse rounded-xl bg-gray-50" />
            ) : (
              <DailyChart days={data?.days || []} />
            )}
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <BreakdownTable
              title="Bo'limlar"
              rows={data?.features || []}
              name={(row) => featureLabel(row.feature)}
            />
            <BreakdownTable
              title="Filiallar"
              rows={data?.branches || []}
              name={(row) => row.name}
            />
          </div>

          <BreakdownTable
            title="Modellar"
            rows={data?.models || []}
            name={(row) => (
              <span>
                {row.model || "—"}
                <span className="ml-1.5 rounded bg-gray-100 px-1.5 py-0.5 text-[11px] text-gray-500">
                  {PROVIDER_LABELS[row.provider] || row.provider}
                </span>
                {!row.priced && (
                  <span className="ml-1.5 text-[11px] text-amber-600">narxi noma'lum</span>
                )}
              </span>
            )}
          />

          {data?.providers?.length > 0 && (
            <Card title="Provayderlar holati">
              <div className="flex flex-wrap gap-2">
                {data.providers.map((p) => (
                  <span
                    key={p.key}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm",
                      p.healthy ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700",
                    )}
                  >
                    <Bot className="size-3.5" strokeWidth={2} />
                    {PROVIDER_LABELS[p.key] || p.label}: {p.model}
                    {!p.healthy && " — vaqtincha chetlab o'tilmoqda"}
                  </span>
                ))}
              </div>
            </Card>
          )}

          <p className="text-xs text-gray-400">
            Narx taxminiy va AQSh dollarida: tokenlar soni modelning narx jadvaliga ko'paytiriladi.
            Aniq summa provayder hisob varag'ida. Narxi noma'lum model (masalan zaxira) summaga
            qo'shilmaydi — uning tokenlari alohida ko'rsatiladi.
          </p>
        </>
      )}
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, hint, tone }) => (
  <Card className="space-y-1">
    <div className="flex items-center gap-2 text-sm text-gray-500">
      <Icon className={cn("size-4", tone === "warn" ? "text-amber-500" : "text-gray-400")} strokeWidth={1.75} />
      {label}
    </div>
    <p className={cn("text-2xl font-semibold tabular-nums", tone === "warn" ? "text-amber-600" : "text-gray-900")}>
      {value}
    </p>
    {hint && <p className="text-xs text-gray-400">{hint}</p>}
  </Card>
);

/**
 * KUNLIK SO'ROVLAR — ustun balandligi so'rovlar soni, tooltipda narx.
 *
 * ⚠️ USTUN NARX EMAS, SO'ROV: zaxira modeli narxsiz bo'lgani uchun narx
 * ustuni o'sha kunlari yolg'on "past" chiqardi; so'rovlar soni esa har
 * doim to'liq.
 */
const DailyChart = ({ days }) => {
  const data = days.map((d) => ({
    ...d,
    label: formatDateUz(d.day, { hideYear: true }),
  }));

  if (!data.some((d) => d.requests > 0)) {
    return <EmptyState icon={Sparkles} title="Bu davrda AI so'rovlari bo'lmagan" />;
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef0f3" />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} minTickGap={12} />
          <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: "#f3f4f6" }}
            content={({ active, payload }) => {
              const row = active && payload?.[0]?.payload;
              if (!row) return null;
              return (
                <div className="rounded-lg border border-gray-100 bg-white px-3 py-2 text-xs shadow-sm">
                  <p className="font-medium text-gray-900">{formatDateUz(row.day)}</p>
                  <p className="text-gray-600">So'rovlar: {formatCount(row.requests)}</p>
                  <p className="text-gray-600">Xarajat: {formatUsd(row.costUsd)}</p>
                  {row.failed > 0 && <p className="text-rose-600">Xato: {formatCount(row.failed)}</p>}
                </div>
              );
            }}
          />
          <Bar dataKey="requests" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

const BreakdownTable = ({ title, rows, name }) => (
  <Card title={title}>
    {rows.length === 0 ? (
      <p className="py-6 text-center text-sm text-gray-400">Ma'lumot yo'q</p>
    ) : (
      <div className="-mx-1 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="text-left text-xs text-gray-400">
              <th className="px-1 pb-2 font-medium">Nomi</th>
              <th className="px-1 pb-2 text-right font-medium">So'rov</th>
              <th className="px-1 pb-2 text-right font-medium">Token</th>
              <th className="px-1 pb-2 text-right font-medium">Xato</th>
              <th className="px-1 pb-2 text-right font-medium">Xarajat</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {rows.map((row, i) => (
              <tr key={i}>
                <td className="px-1 py-2 text-gray-900">{name(row)}</td>
                <td className="px-1 py-2 text-right tabular-nums text-gray-700">{formatCount(row.requests)}</td>
                <td className="px-1 py-2 text-right tabular-nums text-gray-700">
                  {formatCount(row.promptTokens + row.completionTokens)}
                </td>
                <td className={cn("px-1 py-2 text-right tabular-nums", row.failed ? "text-rose-600" : "text-gray-400")}>
                  {row.failed ? formatCount(row.failed) : "—"}
                </td>
                <td className="px-1 py-2 text-right font-medium tabular-nums text-gray-900">
                  {row.costUsd === 0 && row.unpricedTokens > 0 ? "—" : formatUsd(row.costUsd)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </Card>
);

export default AiUsagePage;
