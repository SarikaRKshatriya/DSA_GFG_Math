//You are given an integer n representing the number of digits in a number, and an array arr[] containing digits from 0 to 9. You have to count how many n-digit positive integers can be formed such that at least one digit from the array arr[] appears in the number.
function countValid(n, arr) {
    const validDigits = new Set(arr);
    const invalidDigits = 10 - validDigits.size;
    
    let totalNumbers = 9 * Math.pow(10, n - 1);
    
    // Numbers using only invalid digits
    let invalidOnly;
    if (validDigits.has(0)) {
        // 0 is valid, so invalidDigits doesn't include 0
        invalidOnly = Math.pow(invalidDigits, n);
    } else {
        // 0 is not valid, so invalidDigits includes 0
        // First digit: (invalidDigits - 1), remaining digits: invalidDigits
        invalidOnly = (invalidDigits - 1) * Math.pow(invalidDigits, n - 1);
    }
    
    return totalNumbers - invalidOnly;
}
console.log(countValid(2, [1, 2])); // 34
console.log(countValid(3, [0, 1, 2])); // 271
console.log(countValid(1, [1, 2]));//2
