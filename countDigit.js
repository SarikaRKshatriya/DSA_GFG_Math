function countDigits(x) {
    let res = 0;

    while (x > 0) {
        x = Math.floor(x / 10);
        res++;
    }

    return res;
}

let number = 789;
console.log(countDigits(number)); // Output: 3

function countDigits(num) {
    return Math.abs(num).toString().length;
}
function countDigit(n) {
    // Base case: if 'n' is a single-digit number
    if (parseInt(n / 10) === 0)
        return 1;

    // Recursive case: strip one digit and count
    return 1 + countDigit(parseInt(n / 10));
}
function countDigit(n) {
    // Use logarithm base 10 to count the number of digits
    // log10(n) gives digits - 1, so add 1 and floor the result
    return Math.floor(Math.log10(n) + 1);
}
function countDigit(n)
{
    // Convert the number to a string
    let num = n.toString();

    // Return the length of the string (number of digits)
    return num.length;
}