function countTrailingZeros(n) {
    let res = 0;

    for (let i = 5; i <= n; i = i * 5) {
        res = res + Math.floor(n / i);
    }

    return res;
}
let number = 251;
console.log(countTrailingZeros(number)); // Output: 62
