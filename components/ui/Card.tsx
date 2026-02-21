import { ReactNode } from "react";

// Tipe untuk variasi card
type CardVariant = "default" | "feature" | "testimonial" | "pricing" | "step";

interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  className?: string;
  hoverable?: boolean;
}

// Konfigurasi style untuk setiap variasi (Dark Theme)
const variantStyles: Record<CardVariant, string> = {
  default: `
    glass
    border border-slate-700/50
  `,
  feature: `
    glass
    border border-slate-700/50 
    hover:border-primary-500/50
  `,
  testimonial: `
    glass
    border border-slate-700/50
  `,
  pricing: `
    glass
    border-2 border-primary-500/50
  `,
  step: `
    glass
    border border-slate-700/50
  `,
};

export default function Card({
  children,
  variant = "default",
  className = "",
  hoverable = true,
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl p-6
        transition-all duration-300
        ${hoverable ? "hover:-translate-y-1" : ""}
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

// Card untuk fitur
interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  iconBgColor?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  iconBgColor = "bg-primary-500/20",
}: FeatureCardProps) {
  return (
    <Card variant="feature" className="group">
      {/* Icon container */}
      <div
        className={`
          w-14 h-14 ${iconBgColor} rounded-xl 
          flex items-center justify-center 
          mb-4 
          group-hover:scale-110 transition-transform duration-300
        `}
      >
        <span className="text-2xl">{icon}</span>
      </div>

      {/* Judul */}
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>

      {/* Deskripsi */}
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </Card>
  );
}

// Card untuk testimoni
interface TestimonialCardProps {
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating?: number;
}

export function TestimonialCard({
  name,
  role,
  avatar,
  quote,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <Card variant="testimonial">
      {/* Header dengan avatar */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-full flex items-center justify-center text-2xl overflow-hidden border border-primary-500/30">
          {avatar}
        </div>
        <div>
          <p className="font-semibold text-white">{name}</p>
          <p className="text-sm text-slate-500">{role}</p>
        </div>
      </div>

      {/* Rating bintang */}
      <div className="flex gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={i < rating ? "text-yellow-400" : "text-slate-600"}
          >
            ⭐
          </span>
        ))}
      </div>

      {/* Quote */}
      <p className="text-slate-300 italic leading-relaxed">"{quote}"</p>
    </Card>
  );
}

// Card untuk langkah-langkah
interface StepCardProps {
  stepNumber: number;
  title: string;
  description: string;
  icon: ReactNode;
}

export function StepCard({
  stepNumber,
  title,
  description,
  icon,
}: StepCardProps) {
  return (
    <Card variant="step" className="relative">
      {/* Nomor langkah */}
      <div
        className="
          absolute -top-4 -left-4
          w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 text-white
          rounded-full flex items-center justify-center
          font-bold text-lg shadow-lg shadow-primary-500/25
        "
      >
        {stepNumber}
      </div>

      {/* Icon */}
      <div className="text-4xl mb-4 mt-2">{icon}</div>

      {/* Judul */}
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>

      {/* Deskripsi */}
      <p className="text-slate-400">{description}</p>
    </Card>
  );
}

// Card untuk statistik
interface StatCardProps {
  value: string;
  label: string;
  icon: ReactNode;
}

export function StatCard({ value, label, icon }: StatCardProps) {
  return (
    <Card variant="default" className="text-center">
      <div className="text-4xl mb-2">{icon}</div>
      <div className="text-3xl font-bold gradient-text mb-1">{value}</div>
      <div className="text-slate-400">{label}</div>
    </Card>
  );
}
