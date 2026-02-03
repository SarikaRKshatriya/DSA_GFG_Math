function lcm(a, b) {
    
    // Larger value
    let g = Math.max(a, b);
    
    // Smaller value
    let s = Math.min(a, b); 

    for (let i = g; i <= a * b; i += g) {
        if (i % s === 0)
            return i;
    }
    return a * b; 
}

// Driver code
let a = 10, b = 5;
console.log(lcm(a, b));

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function lcm(a, b) {
    return (a / gcd(a, b)) * b;
}