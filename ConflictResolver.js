var bonus = 5000;
function calculateSalary() {
	let salary = 40000;
	// local variable controls whether bonus is applied
	let isPermanent = true;
	let total = salary;
	if (isPermanent) {
		total += bonus;
	}
	console.log('Inside calculateSalary (local isPermanent =', isPermanent + '): Total salary =', total);
}
function calculateSalaryUsingGlobal() {
	let salary = 40000;
	let total = salary;
	if (typeof isPermanent !== 'undefined' && isPermanent) {
		total += bonus;
	}
	console.log('Inside calculateSalaryUsingGlobal (global isPermanent =', (typeof isPermanent === 'undefined' ? 'undefined' : isPermanent) + '): Total salary =', total);
}
// Demonstration
calculateSalary(); // uses local isPermanent = true, bonus added
// Create a global `isPermanent` accidentally by assigning without let/var/const
isPermanent = false; // becomes global
console.log('\nAfter assigning `isPermanent = false` at top-level (no let/var/const): global isPermanent =', isPermanent);
calculateSalary(); // still uses its own local isPermanent (true)
calculateSalaryUsingGlobal(); // uses global isPermanent (false) so bonus not added
// Change the global isPermanent to true and call again
isPermanent = true;
console.log('\nSet global isPermanent =', isPermanent);
calculateSalaryUsingGlobal(); // now uses global true and bonus is added