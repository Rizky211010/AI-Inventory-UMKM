"use client";

import { ReactNode } from "react";
import AuthGuard from "@/components/auth/AuthGuard";

interface SettingsLayoutProps {
  children: ReactNode;
}

export default function SettingsLayout({ children }: SettingsLayoutProps) {
  return (
    <AuthGuard>
      {children}
    </AuthGuard>
  );
}
