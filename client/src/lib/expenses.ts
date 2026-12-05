import type { ExpenseItem } from "@/Store/Expense/expenseStore";

export const EXPENSE_CATEGORIES = [
  "Groceries",
  "Dining",
  "Utilities",
  "Transit",
  "Coffee",
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

const CATEGORY_DOT_CLASSES: Record<string, string> = {
  Groceries: "bg-cat-groceries",
  Dining: "bg-cat-dining",
  Utilities: "bg-cat-utilities",
  Transit: "bg-cat-transit",
  Coffee: "bg-cat-coffee",
};

export function getCategoryDotClass(category: string): string {
  return CATEGORY_DOT_CLASSES[category] ?? "bg-light-outline";
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(date);
}

export function getMonthKey(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "unknown";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

export function formatMonthLabel(monthKey: string): string {
  if (monthKey === "all") return "All periods";
  const [yearStr, monthStr] = monthKey.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  if (!year || !month) return monthKey;
  const date = new Date(year, month - 1, 1);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatDateRangeLabel(expenses: ExpenseItem[]): string {
  if (expenses.length === 0) {
    return "No logged expenses · Household summary";
  }
  const timestamps = expenses
    .map((e) => new Date(e.createdAt).getTime())
    .filter((t) => !Number.isNaN(t));

  if (timestamps.length === 0) {
    return "Household summary";
  }

  const minDate = new Date(Math.min(...timestamps));
  const maxDate = new Date(Math.max(...timestamps));

  const sameYear = minDate.getFullYear() === maxDate.getFullYear();
  const sameMonth = sameYear && minDate.getMonth() === maxDate.getMonth();
  const sameDay = sameMonth && minDate.getDate() === maxDate.getDate();

  if (sameDay) {
    const formatted = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(minDate);
    return `${formatted} · Household summary`;
  }

  if (sameMonth) {
    const monthName = new Intl.DateTimeFormat("en-US", { month: "long" }).format(
      minDate,
    );
    return `${monthName} ${minDate.getDate()} – ${maxDate.getDate()}, ${minDate.getFullYear()} · Household summary`;
  }

  const startStr = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: sameYear ? undefined : "numeric",
  }).format(minDate);
  const endStr = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(maxDate);

  return `${startStr} – ${endStr} · Household summary`;
}

export interface CategorySummary {
  category: string;
  count: number;
  total: number;
  average: number;
  share: number;
  dotClass: string;
}

export interface ReportSummary {
  sortedExpenses: ExpenseItem[];
  totalSpend: number;
  receiptCount: number;
  activeDays: number;
  dailyAverage: number;
  largestExpense: ExpenseItem | null;
  categorySummaries: CategorySummary[];
  dateRangeLabel: string;
}

export function computeReportSummary(expenses: ExpenseItem[]): ReportSummary {
  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  let totalSpend = 0;
  let largestExpense: ExpenseItem | null = null;
  const dayKeys = new Set<string>();
  const categoryMap = new Map<string, { count: number; total: number }>();

  for (const item of sortedExpenses) {
    const amount = Number(item.amount) || 0;
    totalSpend += amount;

    if (!largestExpense || amount > Number(largestExpense.amount)) {
      largestExpense = item;
    }

    const parsed = new Date(item.createdAt);
    if (!Number.isNaN(parsed.getTime())) {
      dayKeys.add(
        `${parsed.getFullYear()}-${parsed.getMonth() + 1}-${parsed.getDate()}`,
      );
    }

    const existing = categoryMap.get(item.category) ?? { count: 0, total: 0 };
    categoryMap.set(item.category, {
      count: existing.count + 1,
      total: existing.total + amount,
    });
  }

  const activeDays = dayKeys.size;
  const dailyAverage = activeDays > 0 ? totalSpend / activeDays : 0;

  const categorySummaries: CategorySummary[] = Array.from(categoryMap.entries())
    .map(([category, stats]) => ({
      category,
      count: stats.count,
      total: stats.total,
      average: stats.count > 0 ? stats.total / stats.count : 0,
      share: totalSpend > 0 ? (stats.total / totalSpend) * 100 : 0,
      dotClass: getCategoryDotClass(category),
    }))
    .sort((a, b) => b.total - a.total);

  return {
    sortedExpenses,
    totalSpend,
    receiptCount: sortedExpenses.length,
    activeDays,
    dailyAverage,
    largestExpense,
    categorySummaries,
    dateRangeLabel: formatDateRangeLabel(sortedExpenses),
  };
}
