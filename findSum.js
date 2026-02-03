function findSum(n) {
    if (n <= 0) {
        return 0;
    }
    return (n * (n + 1)) / 2;
}

// Test cases
console.log(findSum(5));   // Output: 15
console.log(findSum(10));  // Output: 55
console.log(findSum(0));   // Output: 0

function findSum(n) {
    if (n <= 0) return 0;
    return n + findSum(n - 1);
}