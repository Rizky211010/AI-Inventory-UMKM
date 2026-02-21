"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/auth-context";
import { LogOut, User, Settings } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  // Deteksi scroll untuk menambahkan efek glassmorphism dengan shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#fitur", label: "Fitur" },
    { href: "#demo", label: "Demo" },
    { href: "#cara-kerja", label: "Cara Kerja" },
    { href: "#testimoni", label: "Testimoni" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "glass border-b border-slate-700/50 shadow-lg shadow-black/10 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo - Kiri */}
          <Link
            href="/"
            className="flex items-center gap-3 group flex-shrink-0"
          >
            {/* Logo Icon dengan Scanner Effect */}
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center overflow-hidden shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/40 transition-shadow">
              {/* Scanner line animation */}
              <div className="absolute inset-0 opacity-50">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-white animate-scan" />
              </div>
              {/* Camera icon */}
              <svg
                className="w-5 h-5 text-white relative z-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold font-display gradient-text">
                Nusantara Vision
              </span>
              <span className="text-[10px] text-slate-400 tracking-wider uppercase">
                AI Inventory
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Tengah */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center gap-1 px-2 py-1.5 rounded-full bg-slate-800/30 backdrop-blur-sm border border-slate-700/30">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm text-slate-300 hover:text-white transition-all font-medium rounded-full hover:bg-slate-700/50"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop CTA - Kanan */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <Link
              href="/dashboard"
              className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors font-medium"
            >
              Dashboard
            </Link>
            
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/settings"
                  className="p-2 rounded-lg text-slate-400 hover:text-primary-400 hover:bg-slate-800/50 transition-all"
                  title="Settings"
                >
                  <Settings size={18} />
                </Link>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-success-500 to-success-600 flex items-center justify-center text-white text-xs font-bold">
                    {user?.fullName?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span className="text-sm text-slate-300 font-medium max-w-[100px] truncate">
                    {user?.fullName || "User"}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800/50 transition-all"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm overflow-hidden bg-gradient-to-r from-success-500 to-success-600 text-white shadow-lg shadow-success-500/25 hover:shadow-success-500/40 hover:scale-[1.02] transition-all"
              >
                <span className="relative z-10">Masuk</span>
                <User className="w-4 h-4 relative z-10" />
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2.5 rounded-xl text-slate-300 hover:text-white glass border border-slate-700/50 transition-all"
            aria-label="Toggle menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-[400px] pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-2 pt-4 border-t border-slate-700/50">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all font-medium"
            >
              Dashboard
            </Link>
            
            {isAuthenticated ? (
              <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="mt-2 mx-2 px-4 py-3.5 rounded-xl font-semibold text-center bg-red-500/20 text-red-400 border border-red-500/30 flex items-center justify-center gap-2"
              >
                <LogOut size={18} />
                Logout
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="mt-2 mx-2 px-4 py-3.5 rounded-xl font-semibold text-center bg-gradient-to-r from-success-500 to-success-600 text-white shadow-lg shadow-success-500/25"
              >
                Masuk
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
