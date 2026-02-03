function isPalindrome(num) {
    const str = Math.abs(num).toString();
    return str === str.split('').reverse().join('');
}
function countDigits(num) {
    return Math.abs(num).toString().length;
}

function factorial(num) {
    if (num < 0) return undefined;
    if (num === 0 || num === 1) return 1;
    return num * factorial(num - 1);
}

function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
    
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
    
}
function lcm(a, b) {
    return (Math.abs(a) * Math.abs(b)) / gcd(a, b);
}

    function isPrime(num) {
            if (num < 2) return false;
            if (num === 2) return true;
            if (num % 2 === 0) return false;
            for (let i = 3; i * i <= num; i += 2) {
                if (num % i === 0) return false;
            }
            return true;
        }

        function primeFactors(num) {
            const factors = [];
            num = Math.abs(num);
            
            for (let i = 2; i * i <= num; i++) {
                while (num % i === 0) {
                    factors.push(i);
                    num /= i;
                }
            }
            
            if (num > 1) factors.push(num);
            return factors;
        }

function primesBelow(num) {
    if (num < 2) return [];
    
    // Sieve of Eratosthenes
    const sieve = new Array(num).fill(true);
    sieve[0] = sieve[1] = false; // 0 and 1 are not prime
    
    for (let i = 2; i * i < num; i++) {
        if (sieve[i]) {
            // Mark all multiples of i as not prime
            for (let j = i * i; j < num; j += i) {
                sieve[j] = false;
            }
        }
    }
    
    // Collect all prime numbers
    const primes = [];
    for (let i = 2; i < num; i++) {
        if (sieve[i]) {
            primes.push(i);
        }
    }
    return primes;
}

function power(n, x) {
    return Math.pow(n, x);
}
function powerBitwise(n, x) {
    let result = 1;
    let base = n;
    
    while (x > 0) {
        if (x & 1) {
            result *= base;
        }
        base *= base;
        x >>= 1;
    }
    return result;
}