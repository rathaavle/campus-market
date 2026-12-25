"use client";

import { useState } from "react";
import { User, Mail, Calendar, Eye, EyeOff } from "lucide-react";
import type { Listing } from "@/types/listing";

function maskEmail(email: string): string {
  const [, domain] = email.split("@");
  return `****@${domain}`;
}

interface SellerInfoProps {
  listing: Listing;
}

export default function SellerInfo({ listing }: SellerInfoProps) {
  const [showEmail, setShowEmail] = useState(false);

  return (
    <div className="bg-surface border border-border-color rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold text-main-text">
        Seller Information
      </h2>

      {/* Seller name */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-light-blue rounded-full flex items-center justify-center">
          <User size={20} className="text-primary" aria-hidden="true" />
        </div>
        <div>
          <p className="font-medium text-main-text">{listing.seller_name}</p>
          <p className="text-secondary-text text-sm">Seller</p>
        </div>
      </div>

      {/* Email with reveal toggle */}
      <div className="flex items-start gap-2 flex-wrap">
        <Mail
          size={16}
          className="text-secondary-text shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <span className="text-sm text-main-text break-all min-w-0">
          {showEmail ? listing.seller_email : maskEmail(listing.seller_email)}
        </span>
        <button
          onClick={() => setShowEmail(!showEmail)}
          aria-label={showEmail ? "Hide seller email" : "Show seller email"}
          className="text-primary text-xs hover:underline flex items-center gap-1 shrink-0"
        >
          {showEmail ? (
            <>
              <EyeOff size={12} aria-hidden="true" /> Hide
            </>
          ) : (
            <>
              <Eye size={12} aria-hidden="true" /> Show email
            </>
          )}
        </button>
      </div>

      {/* Listing date */}
      <div className="flex items-center gap-2">
        <Calendar
          size={16}
          className="text-secondary-text"
          aria-hidden="true"
        />
        <span className="text-sm text-secondary-text">
          Listed on{" "}
          {new Date(listing.created_at).toLocaleDateString("id-ID", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      </div>
    </div>
  );
}
