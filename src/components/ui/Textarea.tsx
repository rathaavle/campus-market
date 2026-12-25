"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  id: string;
}

export function Textarea({
  label,
  error,
  id,
  className,
  maxLength,
  value,
  defaultValue,
  onChange,
  rows = 4,
  ...props
}: TextareaProps) {
  const errorId = `${id}-error`;

  // Track character count when maxLength is provided.
  // Initialize from the controlled `value` prop or the `defaultValue`, falling back to 0.
  const [currentLength, setCurrentLength] = useState<number>(() => {
    if (value !== undefined) return String(value).length;
    if (defaultValue !== undefined) return String(defaultValue).length;
    return 0;
  });

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    if (maxLength !== undefined) {
      setCurrentLength(e.target.value.length);
    }
    onChange?.(e);
  }

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-main-text"
        >
          {label}
        </label>
      )}

      <textarea
        id={id}
        rows={rows}
        maxLength={maxLength}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={error ? true : undefined}
        className={cn(
          "w-full px-3 py-2 border rounded-lg text-main-text placeholder-secondary-text",
          "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
          "transition-colors resize-vertical",
          error
            ? "border-error"
            : "border-border-color bg-surface",
          className
        )}
        {...props}
      />

      {maxLength !== undefined && (
        <p className="text-secondary-text text-xs mt-1 text-right">
          {currentLength}/{maxLength}
        </p>
      )}

      {error && (
        <p id={errorId} className="text-error text-sm mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default Textarea;
