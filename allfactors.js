// function printDivisors(n) {
    
//     let divisors = [];

//     for (let i = 1; i <= n; i++) {
        
//         // i is a divisor of n
//         if (n % i === 0) {
//             divisors.push(i);
//         }
//     }

//     return divisors;
// }


// Function to print the divisors
function printDivisors(n) {
    // Separate condition for input 1
    if (n === 1) {
        return "1";
    }
    
    let divisors = [];
    // Note that this loop runs till square root
    for (let i = 1; i <= Math.sqrt(n); i++) {
        console.log("i:", i);
        //console.log("Math.sqrt(n):", Math.sqrt(n));

        if (n % i === 0) {

            // If divisors are equal, print only one
            if (n / i === i) {
                divisors.push(i);
            }
            // Otherwise print both 
            else {
                divisors.push(i);
                divisors.push(n / i);

            }
        }
    }
    console.log("Divisors array before return:", divisors);
    divisors.sort((a, b) => a - b)
    return divisors.join(" ");
}

// Driver Code 
let divisors = printDivisors(1);
for (let div of divisors) {
    process.stdout.write(div + " ");
}


