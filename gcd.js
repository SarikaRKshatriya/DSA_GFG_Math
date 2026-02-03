function gcd(a, b) {

    // Find Minimum of a and b
    let result = Math.min(a, b);

    while (result > 0) {
        if (a % result === 0 && b % result === 0) {
            break;
        }
        result--;
    }

    // Return gcd of a and b
    return result;
}

// Driver Code
let a = 6;
let b = 28;
console.log(gcd1(a, b));

function gcd(a, b) {
    // Everything divides 0
    if (a === 0)
        return b;
    if (b === 0)
        return a;

    // Base case
    if (a === b)
        return a;

    // a is greater
    if (a > b)
        return gcd(a - b, b);
    return gcd(a, b - a);
}

function gcd(a, b) {
    // Everything divides 0
    if (a === 0)
        return b;
    if (b === 0)
        return a;

    // Base case
    if (a === b)
        return a;

    // a is greater
    if (a > b) {
        if (a % b === 0)
            return b;
        return gcd(a - b, b);
    }

    // b is greater
    if (b % a === 0)
        return a;
    return gcd(a, b - a);
}

// Recursive function to calculate GCD using Euclidean algorithm
function gcd1(a, b) {
    if(b===0){
        return a;
    }
    else{
        console.log(b, a%b)
        return gcd1(b, a%b);
    }
    console.log(b, a%b)
    //return b === 0 ? a : gcd1(b, a % b);
}