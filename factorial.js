function fact(n) {
    let res = 1;

    for (let i = 2; i <= n; i++) {
        res = res * i;
    }
    return res;
}

let number = 5;
console.log(fact(number)); // Output: 120

function fact(n) {
    if (n === 0) {
        return 1;
    }
    return n * fact(n - 1);
}