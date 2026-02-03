function primeFactor(n) {
    let ans = [];
    
    // Loop from 2 to n
    for (let i = 2; i <= n; i++) {
        
        // n % i == 0 means n is divisible by i
        while (n % i === 0 && n > 0) {
            ans.push(i); 
            
            // divide n by i to remove this factor
            n = n / i; 
        }
    }
    return ans;
}

//Driver Code 

let n = 18;
let ans = primeFactor(n);
for (let x of ans) {
    process.stdout.write(x + ' ');
}

function primeFactors(n) {

    // Print the number of 2s that divide n
    while (n % 2 == 0) {

        console.log(2 + " ");
        n = Math.floor(n / 2);
    }

    // n must be odd at this point.
    // So we can skip one element
    // (Note i = i +2)

    for (let i = 3; i <= Math.floor(Math.sqrt(n));
         i = i + 2) {

        // While i divides n, print i
        // and divide n
        while (n % i == 0) {

            process.stdout.write(i + " ");
            n = Math.floor(n / i);
        }
    }

    // This condition is to handle the
    // case when n is a prime number
    // greater than 2
    if (n > 2)
        process.stdout.write(n + " ");
}
