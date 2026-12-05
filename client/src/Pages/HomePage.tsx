import { useEffect, useMemo, useState } from "react";
import { Calendar, ChevronDown, LogOut, Plus } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { CategoryBreakdown } from "@/components/CategoryBreakdown";
import { ExpenseModal } from "@/components/ExpenseModal";
import { ItemizedStatement } from "@/components/ItemizedStatement";
import { ReportMetrics } from "@/components/ReportMetrics";
import {
  computeReportSummary,
  formatMonthLabel,
  getMonthKey,
} from "@/lib/expenses";
import { useAuthStore } from "@/Store/auth/authStore";
import {
  useExpenseStore,
  type ExpenseItem,
} from "@/Store/Expense/expenseStore";

const HomePage = () => {
  const { authUser, logout } = useAuthStore();
  const {
    expenses,
    isLoading,
    getAllExpenses,
    deleteExpense,
    resetExpenses,
  } = useExpenseStore();

  const [selectedPeriod, setSelectedPeriod] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<ExpenseItem | null>(
    null,
  );

  useEffect(() => {
    if (authUser) {
      void getAllExpenses();
    }
  }, [authUser, getAllExpenses]);

  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    for (const item of expenses) {
      const key = getMonthKey(item.createdAt);
      if (key !== "unknown") months.add(key);
    }
    return Array.from(months).sort((a, b) => b.localeCompare(a));
  }, [expenses]);

  const activePeriod =
    selectedPeriod === "all" || availableMonths.includes(selectedPeriod)
      ? selectedPeriod
      : "all";

  const periodExpenses = useMemo(() => {
    if (activePeriod === "all") return expenses;
    return expenses.filter(
      (item) => getMonthKey(item.createdAt) === activePeriod,
    );
  }, [expenses, activePeriod]);

  const summary = useMemo(
    () => computeReportSummary(periodExpenses),
    [periodExpenses],
  );

  const handleOpenCreate = () => {
    setEditingExpense(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (expense: ExpenseItem) => {
    setEditingExpense(expense);
    setModalOpen(true);
  };

  const handleLogout = async () => {
    await logout();
    resetExpenses();
  };

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-light-surface text-light-on-surface">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-gutter-md px-gutter-md py-gutter-md sm:gap-gutter-lg sm:px-page-margin sm:py-gutter-lg md:py-gutter-xl">
        {/* Top Header */}
        <header className="flex flex-col gap-gutter-md lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-start gap-gutter-sm sm:items-center sm:gap-gutter-md">
            <BrandLogo className="h-10 w-10 shadow-sm sm:h-11 sm:w-11" />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:gap-gutter-xs">
              <h1 className="font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
                Expense management report
              </h1>
              <p className="break-words font-body text-body-sm text-light-on-surface-variant sm:text-body-md">
                {summary.dateRangeLabel}
                {authUser?.email ? ` · ${authUser.email}` : ""}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm lg:shrink-0">
            {/* Period Filter Pill */}
            <label className="relative inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container sm:flex-initial sm:justify-start sm:px-4">
              <Calendar
                className="h-[18px] w-[18px] shrink-0 text-light-on-surface-variant"
                aria-hidden="true"
              />
              <select
                aria-label="Filter report period"
                value={activePeriod}
                onChange={(e) => {
                  setSelectedPeriod(e.target.value);
                  setSelectedCategory(null);
                }}
                className="w-full cursor-pointer appearance-none bg-transparent pr-5 font-body text-label-md text-light-on-surface outline-none sm:w-auto sm:text-label-lg"
              >
                <option value="all">All periods</option>
                {availableMonths.map((monthKey) => (
                  <option key={monthKey} value={monthKey}>
                    {formatMonthLabel(monthKey)}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 h-4 w-4 text-light-on-surface-variant"
                aria-hidden="true"
              />
            </label>

            {/* Primary Add Expense CTA */}
            <button
              type="button"
              onClick={handleOpenCreate}
              className="inline-flex flex-1 items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-md py-2.5 font-body text-label-md text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary active:scale-[0.99] sm:flex-initial sm:px-gutter-lg sm:py-3 sm:text-label-lg"
            >
              <Plus className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Add expense</span>
            </button>

            {/* Logout Button */}
            <button
              type="button"
              onClick={() => void handleLogout()}
              aria-label="Log out"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-label-md text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary sm:px-4 sm:py-3 sm:text-label-lg"
            >
              <LogOut
                className="h-[18px] w-[18px] shrink-0 text-light-on-surface-variant"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </header>

        {/* Main Report Content */}
        {isLoading && expenses.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-light-surface-container border-t-light-primary" />
            <p className="font-body text-body-md text-light-on-surface-variant">
              Loading your ledger...
            </p>
          </div>
        ) : (
          <main className="flex flex-col gap-gutter-md sm:gap-gutter-lg">
            <ReportMetrics summary={summary} />

            <CategoryBreakdown
              categories={summary.categorySummaries}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            <ItemizedStatement
              expenses={summary.sortedExpenses}
              totalPeriodSpend={summary.totalSpend}
              selectedCategory={selectedCategory}
              onEdit={handleOpenEdit}
              onDelete={deleteExpense}
              onOpenCreate={handleOpenCreate}
            />
          </main>
        )}
      </div>

      <ExpenseModal
        open={modalOpen}
        onOpenChange={(open) => {
          setModalOpen(open);
          if (!open) setEditingExpense(null);
        }}
        editingExpense={editingExpense}
      />
    </div>
  );
};

export default HomePage;
