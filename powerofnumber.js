// Base number input
let n = 5

// Power input
let power = 3

// Result variable
let num = 1;
for(let i = 0; i < power; ++i){
      num = num * n; 
}

// Display output
console.log(num);

// Recursive function to compute Power
function pow(n, p) {
    if (p == 1) return n;
    return n * pow(n, p - 1);
}

// Creating new array having value n
let numArray = new Array(power).fill(n);

// Calculate the result output
let result = numArray.reduce((res, n) => (res *= n), 1);

//Using bitwise operators
function iterativePowerUsingBitwise(base, exponent) {
    let result = 1;

    while (exponent > 0) {
        if (exponent & 1) {
            result *= base;
        }
        base *= base;
        exponent >>= 1;
    }

    return result;
}

// Example usage
const base = 3;
const exponent = 4;
console.log(iterativePowerUsingBitwise(base, exponent)); // Output: 81