import { X } from "lucide-react";
import { formatCurrency, type CategorySummary } from "@/lib/expenses";

interface CategoryBreakdownProps {
  categories: CategorySummary[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export function CategoryBreakdown({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryBreakdownProps) {
  const hasData = categories.length > 0;
  const allocationAriaLabel = hasData
    ? `Category share bar: ${categories
        .map((c) => `${c.category} ${Math.round(c.share)}%`)
        .join(", ")}`
    : "Category share bar: no expenses logged";

  return (
    <section
      aria-label="Category breakdown"
      className="flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md sm:gap-gutter-lg sm:p-gutter-lg"
    >
      <header className="flex flex-wrap items-start justify-between gap-gutter-sm sm:items-center">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-body text-title-lg text-light-on-surface">
            Category breakdown
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Share of total spend, item count, and average receipt per category
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          {selectedCategory && (
            <button
              type="button"
              onClick={() => onSelectCategory(null)}
              className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container-low px-3 py-1 font-body text-label-md text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container"
            >
              <span>Filter: {selectedCategory}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          <span className="font-mono text-mono-md tabular-nums text-light-on-surface-variant">
            {hasData ? "100% allocated" : "0% allocated"}
          </span>
        </div>
      </header>

      {/* Stacked Allocation Bar */}
      <div
        className="flex h-3.5 w-full gap-0.5 overflow-hidden rounded-full bg-light-surface-container"
        role="img"
        aria-label={allocationAriaLabel}
      >
        {categories.map((item) => (
          <div
            key={item.category}
            className={`h-full transition-all duration-surface-enter ${item.dotClass}`}
            style={{ width: `${Math.max(item.share, 1)}%` }}
            title={`${item.category}: ${item.share.toFixed(1)}%`}
          />
        ))}
      </div>

      {hasData ? (
        <>
          {/* Mobile Card List (< sm) */}
          <ul className="flex flex-col divide-y divide-light-outline-variant sm:hidden">
            {categories.map((item) => {
              const isSelected = selectedCategory === item.category;
              return (
                <li key={item.category}>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectCategory(isSelected ? null : item.category)
                    }
                    className={`flex w-full items-center justify-between gap-gutter-sm rounded-sm px-2 py-3 text-left transition-colors duration-state-change ${
                      isSelected
                        ? "bg-light-surface-container"
                        : "hover:bg-light-surface-container-low"
                    }`}
                  >
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="inline-flex items-center gap-gutter-sm">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dotClass}`}
                          aria-hidden="true"
                        />
                        <span className="truncate font-body text-label-lg text-light-on-surface">
                          {item.category}
                        </span>
                      </span>
                      <span className="pl-4.5 font-body text-body-sm tabular-nums text-light-on-surface-variant">
                        {item.count} {item.count === 1 ? "item" : "items"} · Avg{" "}
                        {formatCurrency(item.average)}
                      </span>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-0.5">
                      <span className="font-mono text-mono-md font-semibold tabular-nums text-light-on-surface">
                        {formatCurrency(item.total)}
                      </span>
                      <span className="font-mono text-body-sm tabular-nums text-light-on-surface-variant">
                        {Math.round(item.share)}% share
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Tablet & Desktop Table (sm+) */}
          <div className="hidden w-full overflow-x-auto sm:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-light-outline-variant">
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
                    <span className="font-body text-label-md">Items</span>
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 text-right text-light-on-surface-variant"
                  >
                    <span className="font-body text-label-md">Avg receipt</span>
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
                    <span className="font-body text-label-md">Total spent</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {categories.map((item) => {
                  const isSelected = selectedCategory === item.category;
                  return (
                    <tr
                      key={item.category}
                      onClick={() =>
                        onSelectCategory(isSelected ? null : item.category)
                      }
                      className={`cursor-pointer transition-colors duration-state-change ${
                        isSelected
                          ? "bg-light-surface-container"
                          : "hover:bg-light-surface-container-low"
                      }`}
                    >
                      <td className="px-gutter-md py-3.5">
                        <span className="inline-flex items-center gap-gutter-sm">
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${item.dotClass}`}
                            aria-hidden="true"
                          />
                          <span className="font-body text-label-lg text-light-on-surface">
                            {item.category}
                          </span>
                        </span>
                      </td>
                      <td className="px-gutter-md py-3.5 text-right text-light-on-surface-variant">
                        <span className="font-mono text-mono-md tabular-nums">
                          {item.count}
                        </span>
                      </td>
                      <td className="px-gutter-md py-3.5 text-right text-light-on-surface-variant">
                        <span className="font-mono text-mono-md tabular-nums">
                          {formatCurrency(item.average)}
                        </span>
                      </td>
                      <td className="px-gutter-md py-3.5 text-right text-light-on-surface-variant">
                        <span className="font-mono text-mono-md tabular-nums">
                          {Math.round(item.share)}%
                        </span>
                      </td>
                      <td className="px-gutter-md py-3.5 text-right text-light-on-surface">
                        <span className="font-mono text-mono-md tabular-nums">
                          {formatCurrency(item.total)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="py-4 text-center font-body text-body-md text-light-on-surface-variant">
          Log an expense to see category allocation and averages.
        </p>
      )}
    </section>
  );
}
