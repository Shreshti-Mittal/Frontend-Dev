// AccessSystem.js
// Boolean Logic Access System
// Variables: isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside
// Access granted only if: Alarm is on, door and window are closed, owner is inside

function checkAccess(isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside) {
    // main secure condition using &&
    const secure = isAlarmOn && isDoorLocked && isWindowClosed && isOwnerInside;

    // gather reasons using ! and || for explanation
    const reasons = [];
    if (!isAlarmOn) reasons.push('Alarm is off');
    if (!isDoorLocked) reasons.push('Door is unlocked');
    if (!isWindowClosed) reasons.push('Window is open');
    if (!isOwnerInside) reasons.push('Owner not inside');

    if (secure) {
        console.log('Secure');
    } else {
        console.log('Unsafe');
        console.log('  Reasons:', reasons.join(', ') || 'Unknown');
    }

    return secure;
}

// Test multiple scenarios
const scenarios = [
    { name: 'All secure', values: [true, true, true, true] },
    { name: 'Alarm off', values: [true, true, false, true] },
    { name: 'Owner not inside', values: [true, true, true, false] },
    { name: 'Door unlocked', values: [false, true, true, true] },
    { name: 'Window open & alarm on', values: [true, false, true, true] },
    { name: 'Multiple failures', values: [false, false, false, false] }
];

console.log('\nAccess System Scenarios:');
scenarios.forEach(s => {
    console.log(`\nScenario: ${s.name}`);
    const [isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside] = s.values;
    console.log('  Inputs:', { isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside });
    checkAccess(isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside);
});

// Export for tests
module.exports = { checkAccess };
