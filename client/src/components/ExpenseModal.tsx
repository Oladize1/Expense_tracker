import { useEffect, useState, type FormEvent } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { EXPENSE_CATEGORIES } from "@/lib/expenses";
import { useExpenseStore, type ExpenseItem } from "@/Store/Expense/expenseStore";

interface ExpenseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingExpense?: ExpenseItem | null;
}

export function ExpenseModal({
  open,
  onOpenChange,
  editingExpense = null,
}: ExpenseModalProps) {
  const { createExpense, editExpense, isSubmitting } = useExpenseStore();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<string>(EXPENSE_CATEGORIES[0]);
  const [validationError, setValidationError] = useState<string | null>(null);

  const isEditMode = Boolean(editingExpense);

  useEffect(() => {
    if (!open) return;
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(String(editingExpense.amount));
      setCategory(editingExpense.category || EXPENSE_CATEGORIES[0]);
    } else {
      setTitle("");
      setAmount("");
      setCategory(EXPENSE_CATEGORIES[0]);
    }
    setValidationError(null);
  }, [open, editingExpense]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);

    const trimmedTitle = title.trim();
    const numericAmount = Number(amount);

    if (trimmedTitle.length < 3) {
      setValidationError("Title must be at least 3 characters long.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setValidationError("Amount must be greater than $0.00.");
      return;
    }

    if (category.trim().length < 3) {
      setValidationError("Please select a category.");
      return;
    }

    const success =
      isEditMode && editingExpense
        ? await editExpense(editingExpense.id, {
            title: trimmedTitle,
            amount: numericAmount,
            category,
          })
        : await createExpense({
            title: trimmedTitle,
            amount: numericAmount,
            category,
          });

    if (success) {
      onOpenChange(false);
    }
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-light-on-surface/35 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          aria-describedby="expense-modal-desc"
          className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface shadow-[0_20px_48px_-12px_rgba(33,26,21,0.16)] focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:w-[calc(100%-2rem)]"
        >
          <form
            id="create-expense-form"
            onSubmit={(e) => void handleSubmit(e)}
            className="flex flex-col gap-gutter-md p-gutter-md sm:gap-gutter-lg sm:p-gutter-lg"
            noValidate
          >
            <header className="flex items-start justify-between gap-gutter-md">
              <div className="flex min-w-0 flex-col gap-gutter-xs">
                <DialogPrimitive.Title className="font-headline text-headline-md text-light-on-surface">
                  {isEditMode ? "Edit expense" : "Log new expense"}
                </DialogPrimitive.Title>
                <DialogPrimitive.Description
                  id="expense-modal-desc"
                  className="font-body text-body-sm text-light-on-surface-variant"
                >
                  {isEditMode
                    ? "Update the title, amount, or category for this entry."
                    : "Enter a title, amount, and category to update your dashboard."}
                </DialogPrimitive.Description>
              </div>

              <DialogPrimitive.Close asChild>
                <button
                  type="button"
                  aria-label="Close dialog"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-light-on-surface-variant transition-colors duration-state-change hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </DialogPrimitive.Close>
            </header>

            <div className="flex flex-col gap-gutter-md">
              {validationError && (
                <div
                  role="alert"
                  className="rounded-default border border-light-error/30 bg-light-error-container px-gutter-md py-2.5 font-body text-body-sm text-light-on-error-container"
                >
                  {validationError}
                </div>
              )}

              {/* Title Field */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">
                  Title
                </span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Trader Joe's Market"
                  autoFocus
                  className="w-full rounded-[12px] border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant outline-none transition-colors duration-state-change focus:border-light-primary focus:bg-light-surface-container-lowest focus:ring-1 focus:ring-light-primary"
                />
              </label>

              {/* Amount Field */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">
                  Amount
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="absolute left-3.5 font-mono text-mono-md text-light-on-surface-variant"
                  >
                    $
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full rounded-[12px] border border-light-outline-variant bg-light-surface-container-low py-2.5 pl-8 pr-gutter-md font-mono text-mono-md tabular-nums text-light-on-surface placeholder:text-light-on-surface-variant outline-none transition-colors duration-state-change focus:border-light-primary focus:bg-light-surface-container-lowest focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </label>

              {/* Category Selector */}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">
                  Category
                </span>
                <div
                  id="category-pill-group"
                  className="flex flex-wrap gap-gutter-sm"
                  role="radiogroup"
                  aria-label="Expense category"
                >
                  {EXPENSE_CATEGORIES.map((cat) => {
                    const isSelected = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setCategory(cat)}
                        className={
                          isSelected
                            ? "inline-flex items-center gap-1.5 rounded-full bg-light-primary px-3.5 py-2 font-body text-label-md text-light-on-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                            : "inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-label-md text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        }
                      >
                        <span>{cat}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <footer className="flex flex-col-reverse gap-gutter-sm pt-gutter-xs sm:flex-row sm:items-center sm:justify-end">
              <DialogPrimitive.Close asChild>
                <button
                  type="button"
                  disabled={isSubmitting}
                  className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-2.5 font-body text-label-lg text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-60 sm:w-auto"
                >
                  Cancel
                </button>
              </DialogPrimitive.Close>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-light-primary px-gutter-lg py-2.5 font-body text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting
                  ? "Saving..."
                  : isEditMode
                    ? "Save changes"
                    : "Save expense"}
              </button>
            </footer>
          </form>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
