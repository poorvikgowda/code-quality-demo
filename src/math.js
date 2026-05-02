// src/math.js
// ⚠️  ESLint will flag: arrow-body-style, prefer-const, eqeqeq issues

// Bad: arrow function body can be simplified (arrow-body-style)
export const add = (a, b) => a + b;

// Bad: arrow function body can be simplified
export const multiply = (a, b) => a * b;

// Bad: using == instead of === (ESLint eqeqeq rule will error)
export const isEqual = (a, b) => a === b;

// Bad: using var (no-var rule)
export const subtract = (a, b) => {
  const result = a - b;
  return result;
};
