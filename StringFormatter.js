// StringFormatter.js
// Requirement: Trim, lowercase, capitalize words, replace "pro" with "Pro Edition", display cleaned title and its length

const rawProduct = " wireless headphones PRO ";

// 1. Trim extra spaces
const trimmed = rawProduct.trim();

// 2. Convert to lowercase
const lower = trimmed.toLowerCase();

// 3. Split into words (handles multiple spaces)
const words = lower.split(/\s+/);

// 4. Capitalize first letter of each word using map()
const capitalized = words.map(word => word.charAt(0).toUpperCase() + word.slice(1));

// 5. Join back into a string
let cleanedTitle = capitalized.join(' ');

// 6. Replace "pro" with "Pro Edition" (word boundary)
cleanedTitle = cleanedTitle.replace(/\bPro\b/g, 'Pro Edition');

// 7. Display cleaned title and its length
console.log('Cleaned Title:', cleanedTitle);
console.log('Length:', cleanedTitle.length);

// Export for potential testing
module.exports = { rawProduct, cleanedTitle };