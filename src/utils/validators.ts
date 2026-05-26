/**
 * Uber_bet - Validation Utilities
 * Feature: Form and data validation functions
 * Branch: feature/validators
 * Commit: feat: add comprehensive validation utilities
 */

import { VALIDATION_RULES } from '../constants';

/**
 * Validates if email has correct format with @ and domain
 * @param email - Email string to validate
 * @returns boolean - True if valid, false otherwise
 */
export const validateEmail = (email: string): boolean => {
  if (!email || email.trim().length === 0) {
    return false;
  }
  return VALIDATION_RULES.EMAIL_REGEX.test(email);
};

/**
 * Validates full name length and content
 * @param fullName - Name string to validate
 * @returns object - { isValid: boolean, message: string }
 */
export const validateFullName = (fullName: string): { isValid: boolean; message: string } => {
  const trimmedName = fullName.trim();

  if (!trimmedName) {
    return { isValid: false, message: 'Full name is required' };
  }

  if (trimmedName.length < VALIDATION_RULES.MIN_NAME_LENGTH) {
    return {
      isValid: false,
      message: `Name must be at least ${VALIDATION_RULES.MIN_NAME_LENGTH} characters long`,
    };
  }

  if (trimmedName.length > VALIDATION_RULES.MAX_NAME_LENGTH) {
    return {
      isValid: false,
      message: `Name cannot exceed ${VALIDATION_RULES.MAX_NAME_LENGTH} characters`,
    };
  }

  return { isValid: true, message: '' };
};

/**
 * Validates phone number format and length
 * @param phone - Phone number string to validate
 * @returns object - { isValid: boolean, message: string }
 */
export const validatePhone = (phone: string): { isValid: boolean; message: string } => {
  const cleanPhone = phone.replace(/\D/g, '');

  if (!cleanPhone) {
    return { isValid: false, message: 'Phone number is required' };
  }

  if (cleanPhone.length < VALIDATION_RULES.MIN_PHONE_LENGTH) {
    return {
      isValid: false,
      message: `Phone number must be at least ${VALIDATION_RULES.MIN_PHONE_LENGTH} digits`,
    };
  }

  if (cleanPhone.length > VALIDATION_RULES.MAX_PHONE_LENGTH) {
    return {
      isValid: false,
      message: `Phone number cannot exceed ${VALIDATION_RULES.MAX_PHONE_LENGTH} digits`,
    };
  }

  if (!VALIDATION_RULES.PHONE_REGEX.test(cleanPhone)) {
    return { isValid: false, message: 'Phone number must contain only numeric digits' };
  }

  return { isValid: true, message: '' };
};

/**
 * Validates gender selection
 * @param gender - Gender value to validate
 * @returns boolean - True if valid gender option
 */
export const validateGender = (gender: string): boolean => {
  const validGenders = ['male', 'female', 'other'];
  return validGenders.includes(gender);
};

/**
 * Validates language selection
 * @param language - Language code to validate
 * @returns boolean - True if valid language option
 */
export const validateLanguage = (language: string): boolean => {
  const validLanguages = ['es', 'en'];
  return validLanguages.includes(language);
};

/**
 * Validates if a field is empty
 * @param value - Value to check
 * @returns boolean - True if field is empty
 */
export const isFieldEmpty = (value: string | undefined): boolean => {
  return !value || value.trim().length === 0;
};

/**
 * Validates entire registration form
 * @param data - Object containing form data
 * @returns object - { isValid: boolean, errors: Record<string, string> }
 */
export const validateRegistrationForm = (data: {
  fullName?: string;
  phone?: string;
  email?: string;
  gender?: string;
  language?: string;
}): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  // Validate full name
  if (isFieldEmpty(data.fullName)) {
    errors.fullName = 'Full name is required';
  } else {
    const nameValidation = validateFullName(data.fullName!);
    if (!nameValidation.isValid) {
      errors.fullName = nameValidation.message;
    }
  }

  // Validate phone
  if (isFieldEmpty(data.phone)) {
    errors.phone = 'Phone number is required';
  } else {
    const phoneValidation = validatePhone(data.phone!);
    if (!phoneValidation.isValid) {
      errors.phone = phoneValidation.message;
    }
  }

  // Validate email
  if (isFieldEmpty(data.email)) {
    errors.email = 'Email is required';
  } else if (!validateEmail(data.email!)) {
    errors.email = 'Please enter a valid email address';
  }

  // Validate gender
  if (isFieldEmpty(data.gender)) {
    errors.gender = 'Gender is required';
  } else if (!validateGender(data.gender!)) {
    errors.gender = 'Please select a valid gender option';
  }

  // Validate language
  if (isFieldEmpty(data.language)) {
    errors.language = 'Language is required';
  } else if (!validateLanguage(data.language!)) {
    errors.language = 'Please select a valid language';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Sanitizes user input by removing special characters
 * @param input - String input to sanitize
 * @returns string - Sanitized input
 */
export const sanitizeInput = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .substring(0, 255);
};

/**
 * Formats phone number for display (123-456-7890)
 * @param phone - Raw phone number
 * @returns string - Formatted phone number
 */
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
};
