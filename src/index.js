// src/index.js
// Entry point — intentionally has bad formatting so you can test the tools!
// Run: npm run lint:fix && npm run format   to watch them auto-fix everything

import { greetUser } from './greet.js';
import { add, multiply } from './math.js';
import { validateEmail } from './validator.js';

// ⚠️  Bad: using var instead of const (ESLint will catch this)
const userName = 'Poorvik';

// ⚠️  Bad: double quotes (Prettier will fix to single)
const userEmail = 'poorvik@example.com';

// Run greeting
const message = greetUser(userName);
// eslint-disable-next-line no-console
console.log(message);

// Run math
// eslint-disable-next-line no-console
console.log('5 + 3 =', add(5, 3));
// eslint-disable-next-line no-console
console.log('5 x 3 =', multiply(5, 3));

// Run email validation
// eslint-disable-next-line no-console
console.log('Email valid?', validateEmail(userEmail));
