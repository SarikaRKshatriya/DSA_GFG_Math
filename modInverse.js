// Given two integers n and m. You have to find the smallest modular multiplicative inverse of n under modulo m. if it does not exist then return -1.
function modInverse(n, m) {
    // n = n % m;
    // console.log(n%m);
    for (let x = 1; x < m; x++) {
        if ((n * x) % m === 1) {
            return x;
        }
    }
    
    return -1;
}
console.log(modInverse(3, 11)); // Output: 4
