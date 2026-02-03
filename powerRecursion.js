//You are given two numbers n and p. You need to find np.
function power(n, p) {
    if (p === 0) {
        return 1;
    }
    return n * power(n, p - 1);
}

console.log(power(2, 5)); // Output: 32