"use client";

import React, { useEffect, useRef, useState } from "react";
import { RefreshCw, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const ACCEPTED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export interface ImageUploaderProps {
  onFileChange: (file: File | null) => void;
  error?: string;
}

export function ImageUploader({ onFileChange, error }: ImageUploaderProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Revoke object URL when previewUrl changes or component unmounts
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;

    // Reset input value so the same file can be re-selected after removal
    if (inputRef.current) {
      inputRef.current.value = "";
    }

    if (!file) return;

    if (!ACCEPTED_MIME_TYPES.includes(file.type)) {
      setLocalError(
        "Please select a valid image file (JPEG, PNG, WebP, or GIF).",
      );
      onFileChange(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setLocalError("Image must be smaller than 5MB.");
      onFileChange(null);
      return;
    }

    const url = URL.createObjectURL(file);
    // Phase 2: replace with supabase.storage.upload()
    setPreviewUrl(url);
    onFileChange(file);
    setLocalError(null);
  }

  function handleReplace() {
    inputRef.current?.click();
  }

  function handleRemove() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setLocalError(null);
    onFileChange(null);
  }

  const displayError = error ?? localError;

  return (
    <div>
      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileSelect}
        aria-hidden="true"
      />

      {previewUrl ? (
        /* Preview state */
        <div>
          <img
            src={previewUrl}
            alt="Preview"
            className="w-full h-48 object-cover rounded-lg"
          />
          <div className="mt-3 flex gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleReplace}
            >
              <RefreshCw size={16} aria-hidden="true" />
              Replace
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRemove}
              className="text-error border-error hover:bg-red-50"
            >
              <X size={16} aria-hidden="true" />
              Remove
            </Button>
          </div>
        </div>
      ) : (
        /* Empty / drop-zone state */
        <label
          className="block border-2 border-dashed border-border-color rounded-xl p-8 text-center cursor-pointer hover:border-primary hover:bg-light-blue transition-colors"
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          aria-label="Upload product image"
        >
          <Upload
            size={32}
            className="mx-auto text-secondary-text mb-3"
            aria-hidden="true"
          />
          <p className="text-main-text font-medium">
            Click to upload or drag and drop
          </p>
          <p className="text-secondary-text text-sm mt-1">
            JPEG, PNG, WebP, GIF up to 5MB
          </p>
        </label>
      )}

      {displayError && (
        <p className="mt-2 text-error text-sm">{displayError}</p>
      )}
    </div>
  );
}

export default ImageUploader;
