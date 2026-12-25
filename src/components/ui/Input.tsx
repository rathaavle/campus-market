import React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  id: string;
}

export function Input({ label, error, id, className, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-main-text mb-1"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "w-full px-3 py-2 border rounded-lg text-main-text placeholder-secondary-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors",
          error ? "border-error" : "border-border-color bg-surface",
          className
        )}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-error text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
