// MathDashboard.js
// Requirements:
// - x = 16.75
// - Display rounded value, square root, power (x^3), random between 10-50
// - Use template literals for a formatted summary

const x = 16.75;

const rounded = Math.round(x);
const sqrt = Math.sqrt(x);
const power = Math.pow(x, 3);
const random= Math.floor(Math.random() * 41) + 10; // 10..50 inclusive

const summary = `Math Dashboard for x = ${x}
- Rounded: ${rounded}
- Square root: ${sqrt}
- Power (x^3): ${power}
- Random (10-50): ${random}`;

console.log(summary);

module.exports = { x, rounded, sqrt, power, random};
