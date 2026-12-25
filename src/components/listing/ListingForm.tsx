"use client";

import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { ImageUploader } from "@/components/listing/ImageUploader";
import {
  validateListingForm,
  ListingFormErrors,
} from "@/lib/validateListingForm";
import { supabase } from "@/lib/supabase";

const CATEGORY_OPTIONS = [
  { value: "Books", label: "Books" },
  { value: "Bikes", label: "Bikes" },
  { value: "Electronics", label: "Electronics" },
  { value: "Furniture", label: "Furniture" },
  { value: "Clothing", label: "Clothing" },
  { value: "Other", label: "Other" },
];

export function ListingForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [sellerEmail, setSellerEmail] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [errors, setErrors] = useState<ListingFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function resetForm() {
    setTitle("");
    setDescription("");
    setPrice("");
    setSellerEmail("");
    setCategory("");
    setImageUrl("");
    setErrors({});
    setSubmitted(false);
    setSubmitting(false);
    setSubmitError(null);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const values = {
      title,
      description,
      price,
      sellerEmail,
      category,
      imageUrl,
    };
    const validationErrors = validateListingForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const listing = {
        title: title.trim(),
        description: description.trim(),
        price: Number(price),
        image_url: imageUrl,
        category,
        seller_email: sellerEmail.trim(),
        seller_name: sellerEmail.split("@")[0],
      };

      const { error } = await supabase.from("listings").insert(listing);
      if (error) throw error;

      setSubmitted(true);
    } catch {
      setSubmitError("Failed to publish listing. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle
          size={64}
          className="text-success mx-auto mb-4"
          aria-hidden="true"
        />
        <h2 className="text-2xl font-bold text-main-text mb-2">
          Listing Published!
        </h2>
        <p className="text-secondary-text mb-6">
          Your item has been listed successfully.
        </p>
        <Button variant="primary" onClick={resetForm}>
          Post Another Item
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <ImageUploader
        onFileChange={(url) => setImageUrl(url ?? "")}
        error={errors.imageUrl}
      />

      <Input
        id="title"
        label="Product Title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={errors.title}
        placeholder="e.g. Used Calculus Textbook"
      />

      <Textarea
        id="description"
        label="Description *"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={errors.description}
        maxLength={1000}
        placeholder="Describe the item..."
      />

      <Input
        id="price"
        label="Price (Rp) *"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        error={errors.price}
        placeholder="e.g. 150000"
        min="0"
      />

      <Input
        id="sellerEmail"
        label="Your Email *"
        type="email"
        value={sellerEmail}
        onChange={(e) => setSellerEmail(e.target.value)}
        error={errors.sellerEmail}
        placeholder="you@university.ac.id"
      />

      <Select
        id="category"
        label="Category *"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        error={errors.category}
        options={CATEGORY_OPTIONS}
        placeholder="Select a category"
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        loading={submitting}
        disabled={submitting}
      >
        {submitting ? "Publishing..." : "Publish Listing"}
      </Button>

      {submitError && (
        <p className="text-error text-sm text-center mt-2" role="alert">
          {submitError}
        </p>
      )}
    </form>
  );
}

export default ListingForm;
