import { useState } from "react";
import { Pencil, Plus, ReceiptText, Trash2 } from "lucide-react";
import {
  formatCurrency,
  formatShortDate,
  getCategoryDotClass,
} from "@/lib/expenses";
import type { ExpenseItem } from "@/Store/Expense/expenseStore";

interface ItemizedStatementProps {
  expenses: ExpenseItem[];
  totalPeriodSpend: number;
  selectedCategory: string | null;
  onEdit: (expense: ExpenseItem) => void;
  onDelete: (id: string) => Promise<boolean>;
  onOpenCreate: () => void;
}

export function ItemizedStatement({
  expenses,
  totalPeriodSpend,
  selectedCategory,
  onEdit,
  onDelete,
  onOpenCreate,
}: ItemizedStatementProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const visibleExpenses = selectedCategory
    ? expenses.filter((e) => e.category === selectedCategory)
    : expenses;

  const visibleTotal = visibleExpenses.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0,
  );

  const handleConfirmDelete = async (id: string) => {
    setDeletingId(id);
    await onDelete(id);
    setDeletingId(null);
    setConfirmDeleteId(null);
  };

  return (
    <section
      aria-label="Itemized expense statement"
      className="flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md sm:p-gutter-lg"
    >
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <h2 className="font-body text-title-lg text-light-on-surface">
          Itemized statement
        </h2>
        <p className="font-body text-body-sm tabular-nums text-light-on-surface-variant">
          {visibleExpenses.length}{" "}
          {visibleExpenses.length === 1 ? "transaction" : "transactions"} ·{" "}
          {formatCurrency(visibleTotal)} total
        </p>
      </header>

      {visibleExpenses.length > 0 ? (
        <>
          {/* Mobile Card List (< md) */}
          <ul className="flex flex-col divide-y divide-light-outline-variant md:hidden">
            {visibleExpenses.map((expense) => {
              const share =
                totalPeriodSpend > 0
                  ? (Number(expense.amount) / totalPeriodSpend) * 100
                  : 0;
              const isConfirming = confirmDeleteId === expense.id;
              const isDeleting = deletingId === expense.id;

              return (
                <li
                  key={expense.id}
                  className="flex flex-col gap-gutter-sm py-3.5 first:pt-1 last:pb-1"
                >
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div className="min-w-0 flex-1">
                      <p className="break-words font-body text-label-lg text-light-on-surface">
                        {expense.title}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-mono-md font-semibold tabular-nums text-light-on-surface">
                      {formatCurrency(expense.amount)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <span className="font-mono text-body-sm tabular-nums text-light-on-surface-variant">
                        {formatShortDate(expense.createdAt)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container px-2.5 py-0.5 text-light-on-surface">
                        <span
                          className={`h-2 w-2 rounded-full ${getCategoryDotClass(expense.category)}`}
                          aria-hidden="true"
                        />
                        <span className="font-body text-label-md">
                          {expense.category}
                        </span>
                      </span>
                      <span className="font-mono text-body-sm tabular-nums text-light-on-surface-variant">
                        {share.toFixed(1)}%
                      </span>
                    </div>

                    {isConfirming ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => void handleConfirmDelete(expense.id)}
                          className="rounded-full bg-light-error px-3 py-1.5 font-body text-label-sm text-light-on-error transition-opacity hover:opacity-90 disabled:opacity-50"
                        >
                          {isDeleting ? "..." : "Delete"}
                        </button>
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-full border border-light-outline-variant bg-light-surface-container-low px-3 py-1.5 font-body text-label-sm text-light-on-surface hover:bg-light-surface-container"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onEdit(expense)}
                          aria-label={`Edit ${expense.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-light-on-surface-variant transition-colors duration-state-change hover:bg-light-surface-container hover:text-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        >
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(expense.id)}
                          aria-label={`Delete ${expense.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-light-on-surface-variant transition-colors duration-state-change hover:bg-light-error-container hover:text-light-on-error-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-error"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Desktop Table (md+) */}
          <div className="hidden w-full overflow-x-auto md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-light-outline-variant">
                  <th
                    scope="col"
                    className="px-gutter-md py-3 text-light-on-surface-variant"
                  >
                    <span className="font-body text-label-md">Date</span>
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 text-light-on-surface-variant"
                  >
                    <span className="font-body text-label-md">Expense</span>
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 text-light-on-surface-variant"
                  >
                    <span className="font-body text-label-md">Category</span>
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 text-right text-light-on-surface-variant"
                  >
                    <span className="font-body text-label-md">Share</span>
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 text-right text-light-on-surface-variant"
                  >
                    <span className="font-body text-label-md">Amount</span>
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 text-right text-light-on-surface-variant"
                  >
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {visibleExpenses.map((expense) => {
                  const share =
                    totalPeriodSpend > 0
                      ? (Number(expense.amount) / totalPeriodSpend) * 100
                      : 0;
                  const isConfirming = confirmDeleteId === expense.id;
                  const isDeleting = deletingId === expense.id;

                  return (
                    <tr
                      key={expense.id}
                      className="transition-colors duration-state-change hover:bg-light-surface-container-low"
                    >
                      <td className="whitespace-nowrap px-gutter-md py-3.5 text-light-on-surface-variant">
                        <span className="font-mono text-mono-md tabular-nums">
                          {formatShortDate(expense.createdAt)}
                        </span>
                      </td>
                      <td className="px-gutter-md py-3.5 text-light-on-surface">
                        <span className="font-body text-label-lg">
                          {expense.title}
                        </span>
                      </td>
                      <td className="px-gutter-md py-3.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container px-3 py-1 text-light-on-surface">
                          <span
                            className={`h-2 w-2 rounded-full ${getCategoryDotClass(expense.category)}`}
                            aria-hidden="true"
                          />
                          <span className="font-body text-label-md">
                            {expense.category}
                          </span>
                        </span>
                      </td>
                      <td className="px-gutter-md py-3.5 text-right text-light-on-surface-variant">
                        <span className="font-mono text-mono-md tabular-nums">
                          {share.toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-gutter-md py-3.5 text-right text-light-on-surface">
                        <span className="font-mono text-mono-md tabular-nums">
                          {formatCurrency(expense.amount)}
                        </span>
                      </td>
                      <td className="px-gutter-md py-3.5 text-right">
                        {isConfirming ? (
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => void handleConfirmDelete(expense.id)}
                              className="rounded-full bg-light-error px-2.5 py-1 font-body text-label-sm text-light-on-error transition-opacity hover:opacity-90 disabled:opacity-50"
                            >
                              {isDeleting ? "..." : "Delete"}
                            </button>
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-full border border-light-outline-variant bg-light-surface-container-low px-2.5 py-1 font-body text-label-sm text-light-on-surface hover:bg-light-surface-container"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => onEdit(expense)}
                              aria-label={`Edit ${expense.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-light-on-surface-variant transition-colors duration-state-change hover:bg-light-surface-container hover:text-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                            >
                              <Pencil className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(expense.id)}
                              aria-label={`Delete ${expense.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-light-on-surface-variant transition-colors duration-state-change hover:bg-light-error-container hover:text-light-on-error-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-error"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center gap-gutter-md rounded-md border border-dashed border-light-outline-variant bg-light-surface-container-low/60 px-gutter-md py-10 text-center sm:px-gutter-lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-light-surface-container text-light-primary">
            <ReceiptText className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-body text-title-md text-light-on-surface">
              {selectedCategory
                ? `No ${selectedCategory} expenses in this period`
                : "No expenses logged yet"}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {selectedCategory
                ? "Clear the category filter or log a new expense."
                : "Add your first receipt to populate the report and category breakdown."}
            </p>
          </div>
          {!selectedCategory && (
            <button
              type="button"
              onClick={onOpenCreate}
              className="inline-flex items-center gap-gutter-sm rounded-full bg-light-primary px-gutter-lg py-2.5 font-body text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container"
            >
              <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>Add expense</span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
