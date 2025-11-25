// ArrayAnalyzer.js
// Requirement: Create an array of 8 random scores between 30 and 100,
// compute highest, lowest, average, number passed (>=50), using map/filter/reduce,
// and display a formatted summary.

// Generate 8 random integer scores between 30 and 100 (inclusive)
const scores = Array.from({ length: 8 }, () => Math.floor(Math.random() * 71) + 30);

// Use spread operator for max/min
const highest = Math.max(...scores);
const lowest = Math.min(...scores);

// Average using reduce
const total = scores.reduce((acc, cur) => acc + cur, 0);
const average = total / scores.length;

// Number of students who passed (>= 50) using filter
const passedCount = scores.filter(score => score >= 50).length;

// Use map to create labeled results
const labeled = scores.map((score, idx) => `Student ${idx + 1}: ${score}`);

// Formatted summary using template literals
const summary = `Student Scores:\n${labeled.join('\\n')}\n\nSummary:\n- Highest: ${highest}\n- Lowest: ${lowest}\n- Average: ${average.toFixed(2)}\n- Passed (>=50): ${passedCount} of ${scores.length}`;

console.log(summary);

module.exports = { scores, highest, lowest, average, passedCount };
