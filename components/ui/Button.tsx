"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

// Tipe untuk variasi button
type ButtonVariant = "primary" | "secondary" | "accent" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

// Konfigurasi style untuk setiap variasi (Dark Theme)
const variantStyles: Record<ButtonVariant, string> = {
  primary: `
    bg-gradient-to-r from-primary-500 to-accent-500 
    hover:from-primary-600 hover:to-accent-600
    text-white 
    shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40
  `,
  secondary: `
    bg-slate-800 hover:bg-slate-700 
    text-white 
    border border-slate-700
  `,
  accent: `
    bg-gradient-to-r from-accent-500 to-accent-400
    hover:from-accent-600 hover:to-accent-500
    text-white 
    shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40
  `,
  outline: `
    border-2 border-primary-500/50 
    text-primary-400 hover:bg-primary-500/10
    bg-transparent
  `,
  ghost: `
    text-slate-300 hover:bg-slate-800
    bg-transparent
  `,
};

// Konfigurasi ukuran
const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-6 py-3 text-base rounded-xl",
  lg: "px-8 py-4 text-lg rounded-xl",
  xl: "px-10 py-5 text-xl rounded-2xl",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2
        font-semibold
        transition-all duration-200
        hover:-translate-y-0.5
        active:translate-y-0
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {/* Loading spinner */}
      {isLoading && (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}

      {/* Icon kiri */}
      {!isLoading && leftIcon && <span>{leftIcon}</span>}

      {/* Teks button */}
      {children}

      {/* Icon kanan */}
      {!isLoading && rightIcon && <span>{rightIcon}</span>}
    </button>
  );
}

// Komponen khusus untuk Demo CTA (pengganti WhatsApp)
export function DemoCTAButton({
  children = "Coba Demo Scanner",
  href = "#demo",
  ...props
}: Omit<ButtonProps, "variant"> & {
  href?: string;
}) {
  return (
    <a href={href}>
      <Button
        variant="primary"
        leftIcon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        }
        {...props}
      >
        {children}
      </Button>
    </a>
  );
}
