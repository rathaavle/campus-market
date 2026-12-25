"use client";

import React, { useEffect, useRef, useState } from "react";
import { Loader2, RefreshCw, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";

const ACCEPTED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export interface ImageUploaderProps {
  onFileChange: (url: string | null) => void;
  error?: string;
}

export function ImageUploader({ onFileChange, error }: ImageUploaderProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // No object URLs to revoke anymore (previewUrl is now a remote URL),
  // but keep the effect in case we ever fall back to a blob URL.
  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  async function handleFileAccepted(file: File) {
    setUploading(true);
    setUploadError(null);

    const fileExt = file.name.split(".").pop();
    const fileName = `${crypto.randomUUID()}.${fileExt}`;
    const filePath = `listings/${fileName}`;

    const { error: storageError } = await supabase.storage
      .from("product-images")
      .upload(filePath, file, { upsert: false });

    if (storageError) {
      setUploadError("Failed to upload image. Please try again.");
      setUploading(false);
      onFileChange(null);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("product-images")
      .getPublicUrl(filePath);

    const publicUrl = urlData.publicUrl;
    setPreviewUrl(publicUrl);
    onFileChange(publicUrl);
    setUploading(false);
  }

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

    setLocalError(null);
    handleFileAccepted(file);
  }

  function handleReplace() {
    inputRef.current?.click();
  }

  function handleRemove() {
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setLocalError(null);
    setUploadError(null);
    onFileChange(null);
  }

  const displayError = error ?? uploadError ?? localError;

  return (
    <div>
      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileSelect}
        disabled={uploading}
        aria-hidden="true"
      />

      {previewUrl && !uploading ? (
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
        /* Empty / uploading / drop-zone state */
        <label
          className="block border-2 border-dashed border-border-color rounded-xl p-8 text-center cursor-pointer hover:border-primary hover:bg-light-blue transition-colors"
          onClick={() => !uploading && inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (!uploading && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          aria-label={uploading ? "Uploading image" : "Upload product image"}
          aria-disabled={uploading}
        >
          {uploading ? (
            <>
              <Loader2
                size={32}
                className="text-primary animate-spin mx-auto mb-2"
                aria-hidden="true"
              />
              <p className="text-main-text font-medium">Uploading...</p>
            </>
          ) : (
            <>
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
            </>
          )}
        </label>
      )}

      {displayError && (
        <p className="mt-2 text-error text-sm">{displayError}</p>
      )}
    </div>
  );
}

export default ImageUploader;
