// JavaScript program to calculate pow(b, e)

function power(b, e) {
    
    // Base Case: pow(b, 0) = 1
    if (e == 0)
        return 1;
    
    if (e < 0)
        return 1 / power(b, -e);
    
    // For all other cases
    return b * power(b, e - 1);
}

// Driver Code
const b = 3.0;
const e = 5;
const res = power(b, e);
console.log(res);

// Recursive function to calculate pow(b, e)
function power(b, e) {

    // Base Case: pow(b, 0) = 1
    if (e == 0)
        return 1;

    if (e < 0)
        return 1 / power(b, -e);

    let temp = power(b, Math.floor(e / 2));

    if (e % 2 == 0)
        return temp * temp;
    else
        return b * temp * temp;
}