import { create } from "zustand";
import { isAxiosError } from "axios";
import { toast } from "react-toast";
import { axiosInstance } from "../axiosInstance";

export interface AuthUser {
  id: string;
  email: string;
}

interface AuthResponse {
  message: string;
  user: AuthUser;
}

interface ApiErrorResponse {
  message?: string;
}

const AUTH_STORAGE_KEY = "authUser";

function readStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "id" in parsed &&
      "email" in parsed &&
      typeof (parsed as AuthUser).id === "string" &&
      typeof (parsed as AuthUser).email === "string"
    ) {
      return parsed as AuthUser;
    }
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "user" in parsed &&
      typeof (parsed as AuthResponse).user?.id === "string" &&
      typeof (parsed as AuthResponse).user?.email === "string"
    ) {
      return (parsed as AuthResponse).user;
    }
    return null;
  } catch {
    return null;
  }
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.message || fallback;
  }
  return fallback;
}

interface AuthState {
  isLoading: boolean;
  isCheckingAuth: boolean;
  error: string | null;
  authUser: AuthUser | null;
  login: (credentials: { email: string; password: string }) => Promise<boolean>;
  register: (credentials: { email: string; password: string }) => Promise<boolean>;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoading: false,
  isCheckingAuth: true,
  error: null,
  authUser: readStoredUser(),

  login: async ({ email, password }) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.post<AuthResponse>("/auth/login", {
        email,
        password,
      });
      const user = response.data.user;
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      set({ isLoading: false, error: null, authUser: user });
      toast.success("Logged in successfully");
      return true;
    } catch (error) {
      const message = getErrorMessage(error, "Failed to log in");
      set({ isLoading: false, error: message, authUser: null });
      toast.error(message);
      return false;
    }
  },

  register: async ({ email, password }) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.post<AuthResponse>("/auth/register", {
        email,
        password,
      });
      const user = response.data.user;
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      set({ isLoading: false, error: null, authUser: user });
      toast.success("Account created successfully");
      return true;
    } catch (error) {
      const message = getErrorMessage(error, "Failed to create account");
      set({ isLoading: false, error: message, authUser: null });
      toast.error(message);
      return false;
    }
  },

  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
      const response = await axiosInstance.get<AuthResponse>("/auth/checkAuth");
      const user = response.data.user;
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      set({ isCheckingAuth: false, error: null, authUser: user });
    } catch {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      set({ isCheckingAuth: false, authUser: null });
    }
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
    } catch {
      // Clear client session even if the logout request fails
    }
    localStorage.removeItem(AUTH_STORAGE_KEY);
    set({ authUser: null, error: null });
    toast.success("Logged out successfully");
  },

  clearSession: () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    set({ authUser: null });
  },
}));
