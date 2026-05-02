// src/validator.js
// Utility: input validation functions

// Bad formatting: Prettier will fix spacing and quotes
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validateName = (name) => {
  if (!name || name.trim().length === 0) {
    return false;
  }
  return name.trim().length >= 2;
};

// Bad: unused variable — ESLint no-unused-vars will warn
export const validateAge = (age) =>
  // maxAge removed — was unused
  age > 0 && age < 100;
