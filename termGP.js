//Given the first 2 terms a and b of a Geometric Series. The task is to find the nth term of the series.
function nthTermGP(a, b, n) {
    // Common ratio
    const r = b / a;
    
    // nth term formula: a * r^(n-1)
    return a * Math.pow(r, n - 1);
}

// Example usage
console.log(nthTermGP(1, 2, 5)); // Output: 16