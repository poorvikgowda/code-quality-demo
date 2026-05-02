// src/greet.js
// ⚠️  This file has intentional formatting issues — run Prettier to fix!

// Bad: no spaces inside braces, arrow function can be simplified
export const greetUser = (name) =>
  `Hello, ${name}! Welcome to the code quality demo.`;

// Bad: extra blank lines, wrong indentation
export const greetWithTime = (name) => {
  const hour = new Date().getHours();
  let period = 'morning';

  if (hour >= 12 && hour < 17) {
    period = 'afternoon';
  } else if (hour >= 17) {
    period = 'evening';
  }

  return `Good ${period}, ${name}!`;
};
