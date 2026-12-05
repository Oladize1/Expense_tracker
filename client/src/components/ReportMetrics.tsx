import { ShoppingBasket, TrendingUp, Wallet } from "lucide-react";
import { formatCurrency, type ReportSummary } from "@/lib/expenses";

interface ReportMetricsProps {
  summary: ReportSummary;
}

export function ReportMetrics({ summary }: ReportMetricsProps) {
  const {
    totalSpend,
    receiptCount,
    activeDays,
    dailyAverage,
    largestExpense,
    categorySummaries,
  } = summary;

  const activeCategoryCount = categorySummaries.length;

  return (
    <section
      aria-label="Report summary metrics"
      className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2 sm:gap-gutter-lg lg:grid-cols-3"
    >
      {/* Metric 1: Total Period Spend */}
      <article className="flex h-full flex-col justify-between gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md sm:gap-gutter-md sm:p-gutter-lg">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-body text-title-md text-light-on-surface">
            Total period spend
          </h2>
          <Wallet
            className="h-5 w-5 shrink-0 text-light-primary"
            aria-hidden="true"
          />
        </header>
        <div className="flex flex-col gap-gutter-xs">
          <p className="break-all font-mono text-[24px] leading-[30px] font-semibold tracking-[-0.5px] tabular-nums text-light-on-surface sm:text-mono-lg">
            {formatCurrency(totalSpend)}
          </p>
          <p className="font-body text-body-sm tabular-nums text-light-on-surface-variant">
            {receiptCount} logged {receiptCount === 1 ? "receipt" : "receipts"}{" "}
            across {activeCategoryCount}{" "}
            {activeCategoryCount === 1 ? "category" : "categories"}
          </p>
        </div>
      </article>

      {/* Metric 2: Daily Average */}
      <article className="flex h-full flex-col justify-between gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md sm:gap-gutter-md sm:p-gutter-lg">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-body text-title-md text-light-on-surface">
            Daily average
          </h2>
          <TrendingUp
            className="h-5 w-5 shrink-0 text-light-secondary"
            aria-hidden="true"
          />
        </header>
        <div className="flex flex-col gap-gutter-xs">
          <p className="break-all font-mono text-[24px] leading-[30px] font-semibold tracking-[-0.5px] tabular-nums text-light-on-surface sm:text-mono-lg">
            {formatCurrency(dailyAverage)}
          </p>
          <p className="font-body text-body-sm tabular-nums text-light-on-surface-variant">
            {activeDays > 0
              ? `Averaged over ${activeDays} active ${activeDays === 1 ? "day" : "days"}`
              : "No active spending days yet"}
          </p>
        </div>
      </article>

      {/* Metric 3: Largest Single Expense */}
      <article className="flex h-full flex-col justify-between gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md sm:col-span-2 sm:gap-gutter-md sm:p-gutter-lg lg:col-span-1">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-body text-title-md text-light-on-surface">
            Largest expense
          </h2>
          <ShoppingBasket
            className="h-5 w-5 shrink-0 text-light-tertiary"
            aria-hidden="true"
          />
        </header>
        <div className="flex flex-col gap-gutter-xs">
          <p className="break-all font-mono text-[24px] leading-[30px] font-semibold tracking-[-0.5px] tabular-nums text-light-on-surface sm:text-mono-lg">
            {largestExpense ? formatCurrency(largestExpense.amount) : "$0.00"}
          </p>
          <p className="truncate font-body text-body-sm text-light-on-surface-variant">
            {largestExpense
              ? `${largestExpense.title} · ${largestExpense.category}`
              : "No expenses recorded"}
          </p>
        </div>
      </article>
    </section>
  );
}
