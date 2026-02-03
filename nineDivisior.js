function countNumbersWithNineDivisors(n) {
    // Function to count divisors of a number
    function countDivisors(num) {
        let count = 0;
        for (let i = 1; i * i <= num; i++) {
            if (num % i === 0) {
                count++;
                if (i !== num / i) {
                    count++;
                }
            }
        }
        return count;
    }

    // Count numbers with exactly 9 divisors
    let result = 0;
    for (let i = 1; i <= n; i++) {
        if (countDivisors(i) === 9) {
            result++;
        }
    }

    return result;
}

// Example usage
console.log(countNumbersWithNineDivisors1(100));  // Output: 2 (36 and 100)
console.log(countNumbersWithNineDivisors(1000)); // Output: 7

// Optimized approach using prime factorization:

// A number has exactly 9 divisors only in two cases:

// When it's of the form: p⁸ (p is prime), or
// When it's of the form: p² × q² (p and q are distinct primes)
// This is much faster than checking all numbers:
// function countNumbersWithNineDivisors(n) {
//     // Get all primes up to sqrt(n)
//     function getPrimes(limit) {
//         const sieve = new Array(limit + 1).fill(true);
//         sieve[0] = sieve[1] = false;
        
//         for (let i = 2; i * i <= limit; i++) {
//             if (sieve[i]) {
//                 for (let j = i * i; j <= limit; j += i) {
//                     sieve[j] = false;
//                 }
//             }
//         }
//         return sieve.map((val, idx) => val ? idx : null).filter(x => x !== null);
//     }

//     let count = 0;
//     const primes = getPrimes(Math.sqrt(n));

//     // Case 1: p^8 (p is prime)
//     for (let p of primes) {
//         let power8 = Math.pow(p, 8);
//         if (power8 <= n) count++;
//     }

//     // Case 2: p^2 * q^2 (p, q are distinct primes)
//     for (let i = 0; i < primes.length; i++) {
//         for (let j = i + 1; j < primes.length; j++) {
//             let product = Math.pow(primes[i], 2) * Math.pow(primes[j], 2);
//             if (product <= n) count++;
//         }
//     }

//     return count;
// }

function countNumbersWithNineDivisors1(n) {
    const divisors = new Array(n + 1).fill(0);
    
    // Count divisors for all numbers using sieve
    for (let i = 1; i <= n; i++) {
        for (let j = i; j <= n; j += i) {
            divisors[j]++;
        }
    }
    
    // Count numbers with exactly 9 divisors
    return divisors.filter(count => count === 9).length;
}

function countNumbersWithNineDivisors(n) {
    const divisorMap = new Map();
    
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j * j <= i; j++) {
            if (i % j === 0) {
                divisorMap.set(i, (divisorMap.get(i) || 0) + 1);
                if (j !== i / j) {
                    divisorMap.set(i, (divisorMap.get(i) || 0) + 1);
                }
            }
        }
    }
    
    return Array.from(divisorMap.values()).filter(count => count === 9).length;
}

function countNumbersWithNineDivisors(n) {
    let count = 0;
    
    // Find all p^8 where p is prime
    for (let p = 2; Math.pow(p, 8) <= n; p++) {
        if (isPrime(p) && Math.pow(p, 8) <= n) {
            count++;
        }
    }
    
    // Find all p^2 * q^2 where p, q are distinct primes
    for (let p = 2; p * p <= n; p++) {
        if (isPrime(p)) {
            for (let q = p + 1; p * p * q * q <= n; q++) {
                if (isPrime(q)) {
                    count++;
                }
            }
        }
    }
    
    return count;
}

function isPrime(num) {
    if (num < 2) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    for (let i = 3; i * i <= num; i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}
    
// Performance Comparison:

// Sieve (Solution 1): O(n log n) - Balanced, good for large n
// Divisor counting (Original): O(n√n) - Slower but simple
// Prime factorization (Solution 3): O(π(√n)²) - Fastest for very large n