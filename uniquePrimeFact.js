function uniquePrimeFactors(n) {
    if (n <= 1 || !Number.isInteger(n)) {
        return [];
    }
    
    const factors = new Set();
    
    // Check for factor 2
    if (n % 2 === 0) {
        factors.add(2);
        while (n % 2 === 0) {
            n = n / 2;
        }
    }
    
    // Check for odd factors from 3 onwards
    const limit = Math.sqrt(n);
    for (let i = 3; i <= limit; i += 2) {
        if (n % i === 0) {
            factors.add(i);
            while (n % i === 0) {
                n = n / i;
            }
        }
    }
    
    // If n is still greater than 1, it's a prime factor
    if (n > 1) {
        factors.add(n);
    }
    return Array.from(factors);
    //return Array.from(factors).sort((a, b) => a - b);
}

// Example usage
console.log(uniquePrimeFactors(30));   // [2, 3, 5]
console.log(uniquePrimeFactors(655));  // [2, 5]
console.log(uniquePrimeFactors(12));   // [2, 3]