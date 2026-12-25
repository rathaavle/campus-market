export interface ListingFormValues {
  title: string;
  description: string;
  price: string; // string because it comes from an input
  sellerEmail: string;
  category: string;
  imageUrl: string;
}

export interface ListingFormErrors {
  title?: string;
  description?: string;
  price?: string;
  sellerEmail?: string;
  category?: string;
  imageUrl?: string;
}

export function validateListingForm(
  values: ListingFormValues,
): ListingFormErrors {
  const errors: ListingFormErrors = {};

  // title: required, non-empty after trim
  if (!values.title.trim()) {
    errors.title = "Title is required.";
  }

  // description: required, non-empty after trim; max 1000 chars
  if (!values.description.trim()) {
    errors.description = "Description is required.";
  } else if (values.description.length > 1000) {
    errors.description = "Description must be 1000 characters or less.";
  }

  // price: required, must parse as a positive number > 0
  if (!values.price.trim()) {
    errors.price = "Price is required.";
  } else {
    const parsed = Number(values.price);
    if (isNaN(parsed) || parsed <= 0) {
      errors.price = "Price must be a positive number.";
    }
  }

  // sellerEmail: required, must match basic email pattern
  if (!values.sellerEmail.trim()) {
    errors.sellerEmail = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.sellerEmail)) {
    errors.sellerEmail = "Please enter a valid email address.";
  }

  // category: required, non-empty
  if (!values.category) {
    errors.category = "Please select a category.";
  }

  // imageUrl: must be a non-empty string
  if (!values.imageUrl) {
    errors.imageUrl = "Please upload a product image.";
  }

  return errors;
}
