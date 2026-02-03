/*
Given a positive integer value n. The task is to find how many numbers less than or equal to n have numbers of divisors exactly 3.

Examples:

Input: n = 6
Output: 1
Explanation: The only number less than 6 with 3 divisors is 4 which has 1, 2 and 4 as divisors.
Input: n = 10
Output: 2
Explanation: 4 and 9 have 3 divisors.
*/
// Helper function to check if a number is prime
function isPrime(num) {
    if (num < 2) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    
    for (let i = 3; i * i <= num; i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

// Optimized using prime factorization
// A number has exactly 3 divisors iff it's p^2 (square of a prime)
// This is because divisors = (a1+1)(a2+1)...(ak+1), and 3 is prime
function countNumbersWithExactly3Divisors(n) {
    let count = 0;
    
    // Check all primes p where p^2 <= n
    for (let p = 2; p * p <= n; p++) {
        if (isPrime(p)) {
            count++;
        }
    }
    
    return count;
}

console.log(countNumbersWithExactly3Divisors(6));   // Output: 1
console.log(countNumbersWithExactly3Divisors(10));  // Output: 2