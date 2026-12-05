import { create } from "zustand";
import { isAxiosError } from "axios";
import { toast } from "react-toast";
import { axiosInstance } from "../axiosInstance";
import { useAuthStore } from "../auth/authStore";

export type ExpenseItem = {
  id: string;
  title: string;
  amount: number;
  category: string;
  user?: string;
  createdAt: string;
  updatedAt: string;
};

export type ExpensePayload = {
  title: string;
  amount: number;
  category: string;
};

interface ApiErrorResponse {
  message?: string;
}

function handleApiError(error: unknown, fallback: string): string {
  if (isAxiosError<ApiErrorResponse>(error)) {
    const status = error.response?.status;
    if (status === 401 || status === 403) {
      useAuthStore.getState().clearSession();
    }
    return error.response?.data?.message || fallback;
  }
  return fallback;
}

interface ExpenseState {
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
  expenses: ExpenseItem[];
  getAllExpenses: () => Promise<void>;
  createExpense: (payload: ExpensePayload) => Promise<boolean>;
  editExpense: (id: string, payload: ExpensePayload) => Promise<boolean>;
  deleteExpense: (id: string) => Promise<boolean>;
  resetExpenses: () => void;
}

export const useExpenseStore = create<ExpenseState>((set) => ({
  isLoading: false,
  isSubmitting: false,
  error: null,
  expenses: [],

  getAllExpenses: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get<{
        message: string;
        expenses: ExpenseItem[];
      }>("/expenses");
      const items = Array.isArray(response.data?.expenses)
        ? response.data.expenses
        : [];
      set({ isLoading: false, error: null, expenses: items });
    } catch (error) {
      const message = handleApiError(error, "Failed to load expenses");
      set({ isLoading: false, error: message });
      toast.error(message);
    }
  },

  createExpense: async (payload) => {
    set({ isSubmitting: true, error: null });
    try {
      const response = await axiosInstance.post<{
        message: string;
        expense: ExpenseItem;
      }>("/expenses/create", payload);
      const created = response.data.expense;
      set((state) => ({
        isSubmitting: false,
        error: null,
        expenses: [created, ...state.expenses],
      }));
      toast.success("Expense logged successfully");
      return true;
    } catch (error) {
      const message = handleApiError(error, "Failed to create expense");
      set({ isSubmitting: false, error: message });
      toast.error(message);
      return false;
    }
  },

  editExpense: async (id, payload) => {
    set({ isSubmitting: true, error: null });
    try {
      const response = await axiosInstance.patch<{
        message: string;
        expense: ExpenseItem;
      }>(`/expenses/edit/${id}`, payload);
      const updated = response.data.expense;
      set((state) => ({
        isSubmitting: false,
        error: null,
        expenses: state.expenses.map((item) => (item.id === id ? updated : item)),
      }));
      toast.success("Expense updated successfully");
      return true;
    } catch (error) {
      const message = handleApiError(error, "Failed to update expense");
      set({ isSubmitting: false, error: message });
      toast.error(message);
      return false;
    }
  },

  deleteExpense: async (id) => {
    set({ error: null });
    try {
      await axiosInstance.delete(`/expenses/delete/${id}`);
      set((state) => ({
        expenses: state.expenses.filter((item) => item.id !== id),
      }));
      toast.success("Expense deleted");
      return true;
    } catch (error) {
      const message = handleApiError(error, "Failed to delete expense");
      set({ error: message });
      toast.error(message);
      return false;
    }
  },

  resetExpenses: () => {
    set({ expenses: [], error: null, isLoading: false, isSubmitting: false });
  },
}));
