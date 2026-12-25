"use client";

import React, { useEffect, useState } from "react";
import { X, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import {
  validateMessageForm,
  type MessageFormErrors,
} from "@/lib/validateMessageForm";
import type { SellerMessage } from "@/types/message";

interface Props {
  listingId: string;
}

export function MessageSellerForm({ listingId }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<MessageFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleClose() {
    setSubmitted(false);
    setErrors({});
    setBuyerName("");
    setBuyerEmail("");
    setMessage("");
    setIsOpen(false);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateMessageForm({
      buyerName,
      buyerEmail,
      message,
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const msg: SellerMessage = {
      id: crypto.randomUUID(),
      listing_id: listingId,
      buyer_name: buyerName.trim(),
      buyer_email: buyerEmail.trim(),
      message: message.trim(),
      created_at: new Date().toISOString(),
    };
    console.log("Message ready for submission:", msg);
    // Phase 2: await supabase.from("messages").insert(msg)
    setSubmitted(true);
  }

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <Button
        variant="primary"
        size="lg"
        className="w-full"
        onClick={() => setIsOpen(true)}
      >
        Message Seller
      </Button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="message-dialog-title"
            className="bg-surface rounded-2xl shadow-xl w-full max-w-md p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <h2
                id="message-dialog-title"
                className="text-xl font-semibold text-main-text"
              >
                Message Seller
              </h2>
              <button
                onClick={handleClose}
                aria-label="Close dialog"
                className="text-secondary-text hover:text-main-text"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Success state */}
            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle
                  size={48}
                  className="text-success mx-auto mb-3"
                  aria-hidden="true"
                />
                <h3 className="font-semibold text-main-text mb-1">
                  Message Sent!
                </h3>
                <p className="text-secondary-text text-sm">
                  Your message has been recorded for this session.
                </p>
                <Button
                  variant="secondary"
                  className="mt-4"
                  onClick={handleClose}
                >
                  Close
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  id="buyerName"
                  label="Your Name *"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  error={errors.buyerName}
                  placeholder="Your name"
                />
                <Input
                  id="buyerEmail"
                  label="Your Email *"
                  type="email"
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  error={errors.buyerEmail}
                  placeholder="you@email.com"
                />
                <Textarea
                  id="message"
                  label="Message *"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  error={errors.message}
                  placeholder="Hi, I'm interested in this item..."
                  rows={4}
                />
                <Button type="submit" variant="primary" className="w-full">
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default MessageSellerForm;
