export interface MessageFormValues {
  buyerName: string
  buyerEmail: string
  message: string
}

export interface MessageFormErrors {
  buyerName?: string
  buyerEmail?: string
  message?: string
}

export function validateMessageForm(values: MessageFormValues): MessageFormErrors {
  const errors: MessageFormErrors = {}

  if (!values.buyerName || values.buyerName.trim() === '') {
    errors.buyerName = 'Your name is required.'
  }

  if (!values.buyerEmail || values.buyerEmail.trim() === '') {
    errors.buyerEmail = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.buyerEmail)) {
    errors.buyerEmail = 'Please enter a valid email address.'
  }

  if (!values.message || values.message.trim() === '') {
    errors.message = 'Message cannot be empty.'
  }

  return errors
}
