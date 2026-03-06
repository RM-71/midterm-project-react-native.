export interface ApplicationFormValues {
  name: string;
  email: string;
  contact: string;
  reason: string;
}

export interface ApplicationFormErrors {
  name?: string;
  email?: string;
  contact?: string;
  reason?: string;
}

const isRequired = (value: string) => value.trim().length > 0;

const hasMinLength = (value: string, minLength: number) =>
  value.trim().length >= minLength;

const hasMaxLength = (value: string, maxLength: number) =>
  value.trim().length <= maxLength;

const isValidName = (value: string) => /^[A-Za-z\s]+$/.test(value.trim());

const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim().toLowerCase());

const isValidContactNumber = (value: string) => {
  const normalized = value.trim();
  if (!/^[\d+\-\s]+$/.test(normalized)) {
    return false;
  }
  const digitsOnly = normalized.replace(/\D/g, "");
  return digitsOnly.length >= 10 && digitsOnly.length <= 15;
};

export const isValidUuid = (value: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value
  );

export const clampSearchInput = (value: string, maxLength = 80) =>
  value.slice(0, maxLength);

export const normalizeSearchQuery = (value: string) =>
  value.trim().toLowerCase();

export const validateApplicationForm = (
  values: ApplicationFormValues
): ApplicationFormErrors => {
  const errors: ApplicationFormErrors = {};

  if (!isRequired(values.name)) {
    errors.name = "Full name is required.";
  } else if (!hasMinLength(values.name, 2)) {
    errors.name = "Name must be at least 2 characters.";
  } else if (!hasMaxLength(values.name, 50)) {
    errors.name = "Name must be 50 characters or less.";
  } else if (!isValidName(values.name)) {
    errors.name = "Name must contain letters and spaces only.";
  }

  if (!isRequired(values.email)) {
    errors.email = "Email is required.";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!isRequired(values.contact)) {
    errors.contact = "Contact number is required.";
  } else if (!isValidContactNumber(values.contact)) {
    errors.contact = "Contact number must be 10 to 15 digits.";
  }

  if (!isRequired(values.reason)) {
    errors.reason = "This field is required.";
  } else if (!hasMinLength(values.reason, 50)) {
    errors.reason = "Reason must be at least 50 characters.";
  } else if (!hasMaxLength(values.reason, 500)) {
    errors.reason = "Reason must be 500 characters or less.";
  }

  return errors;
};
