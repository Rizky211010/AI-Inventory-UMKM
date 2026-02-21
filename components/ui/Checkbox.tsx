"use client";

import { InputHTMLAttributes, forwardRef } from "react";
import { Check } from "lucide-react";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string | React.ReactNode;
  error?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, className = "", id, ...props }, ref) => {
    return (
      <div className="w-full">
        <label className="flex items-start gap-3 cursor-pointer group">
          {/* Custom checkbox */}
          <div className="relative flex-shrink-0 mt-0.5">
            <input
              ref={ref}
              type="checkbox"
              id={id}
              className="peer sr-only"
              {...props}
            />
            <div className={`
              w-5 h-5 
              rounded-md 
              border-2 border-slate-600
              bg-slate-800/50
              transition-all duration-200
              peer-checked:bg-success-500 
              peer-checked:border-success-500
              peer-focus:ring-2 peer-focus:ring-success-500/50
              group-hover:border-slate-500
              ${error ? "border-error-500" : ""}
            `}>
              <Check 
                className="w-3.5 h-3.5 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 transition-opacity" 
                strokeWidth={3}
              />
            </div>
            {/* Checkmark icon (positioned correctly using sibling selector) */}
            <Check 
              className="w-3.5 h-3.5 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 pointer-events-none peer-checked:opacity-100 transition-opacity" 
              strokeWidth={3}
            />
          </div>
          
          {/* Label */}
          {label && (
            <span className="text-sm text-slate-300 leading-relaxed">
              {label}
            </span>
          )}
        </label>
        
        {/* Error message */}
        {error && (
          <p className="mt-2 text-sm text-error-400">{error}</p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

export default Checkbox;
