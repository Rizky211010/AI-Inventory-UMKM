"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import type { Session } from "@supabase/supabase-js";

// ⚠️ MODE DEMO: Database dinonaktifkan sementara
// Untuk mengaktifkan kembali, ganti USE_MOCK_AUTH = false
const USE_MOCK_AUTH = true;

// Tipe data user (untuk aplikasi)
interface User {
  id: string;
  fullName: string;
  email: string;
  businessName: string;
  avatar?: string;
  phone?: string;
}

// Tipe context autentikasi
interface AuthContextType {
  user: User | null;
  session: Session | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<{ success: boolean; error?: string }>;
}

// Data registrasi
interface RegisterData {
  fullName: string;
  businessName: string;
  email: string;
  password: string;
}

// Buat context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Halaman publik yang tidak memerlukan autentikasi
const PUBLIC_PATHS = ["/", "/login", "/register", "/forgot-password", "/syarat", "/privasi"];

const MOCK_STORAGE_KEY = "mock_auth_user";

// Akun demo bawaan
const DEMO_USERS: Record<string, { password: string; user: User }> = {
  "demo@nusantara.id": {
    password: "demo1234",
    user: {
      id: "demo_001",
      fullName: "Budi Santoso",
      email: "demo@nusantara.id",
      businessName: "Warung Pak Budi",
    },
  },
};

// Provider komponen
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Load user dari localStorage saat pertama kali
  useEffect(() => {
    try {
      const stored = localStorage.getItem(MOCK_STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      // abaikan error parsing
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Redirect logic berdasarkan status autentikasi
  useEffect(() => {
    if (isLoading) return;
    const isPublicPath = PUBLIC_PATHS.includes(pathname);
    if (!user && !isPublicPath) {
      router.push("/login");
    }
  }, [user, isLoading, pathname, router]);

  // Fungsi login (mode demo - tanpa database)
  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      // Simulasi delay network
      await new Promise(res => setTimeout(res, 600));

      if (!email || !password) {
        return { success: false, error: "Email dan password wajib diisi" };
      }

      // Cek akun demo dulu, lalu user yang tersimpan di localStorage
      const allUsers: Record<string, { password: string; user: User }> = {
        ...DEMO_USERS,
        ...JSON.parse(localStorage.getItem("mock_users") || "{}"),
      };

      const record = allUsers[email];
      if (!record) {
        return { success: false, error: "Email belum terdaftar. Silakan daftar terlebih dahulu." };
      }
      if (record.password !== password) {
        return { success: false, error: "Email atau password salah" };
      }

      setUser(record.user);
      localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(record.user));
      router.push("/home");
      return { success: true };
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  // Fungsi register (mode demo - tanpa database)
  const register = useCallback(async (data: RegisterData): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      await new Promise(res => setTimeout(res, 600));

      const allUsers: Record<string, { password: string; user: User }> = JSON.parse(
        localStorage.getItem("mock_users") || "{}"
      );

      if (DEMO_USERS[data.email] || allUsers[data.email]) {
        return { success: false, error: "Email sudah terdaftar" };
      }

      const newUser: User = {
        id: `mock_${Date.now()}`,
        fullName: data.fullName,
        email: data.email,
        businessName: data.businessName,
      };

      allUsers[data.email] = { password: data.password, user: newUser };
      localStorage.setItem("mock_users", JSON.stringify(allUsers));

      return { success: true };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fungsi logout
  const logout = useCallback(async () => {
    setUser(null);
    localStorage.removeItem(MOCK_STORAGE_KEY);
    router.push("/");
  }, [router]);

  // Fungsi update profile
  const updateProfile = useCallback(async (data: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: "User tidak ditemukan" };

    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(updated));

    // Update juga di mock_users
    const allUsers: Record<string, { password: string; user: User }> = JSON.parse(
      localStorage.getItem("mock_users") || "{}"
    );
    if (allUsers[user.email]) {
      allUsers[user.email].user = updated;
      localStorage.setItem("mock_users", JSON.stringify(allUsers));
    }

    return { success: true };
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        session: null,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook untuk menggunakan auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
