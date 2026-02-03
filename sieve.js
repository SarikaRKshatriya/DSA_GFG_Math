function sieveOfEratosthenes(N) {
    let primes = [];
    if(N <= 1) return primes;
    
    let isPrime = [];
    for(let i = 0; i <= N; i++) {
        isPrime.push(true);
    }
    isPrime[0] = false;
    isPrime[1] = false;
    
    for(let i = 2; i * i <= N; i++) {
        if(isPrime[i]) {
            for(let j = 2 * i; j <= N; j += i) {
                isPrime[j] = false;
            }
        }
    }
    
    for(let i = 0; i <= N; i++) {
        if(isPrime[i]) primes.push(i);
    }
    
    return primes;
}
console.log(sieveOfEratosthenes(10)); 

function sieveOfEratosthenes(N) {
    if (N <= 1) return [];
    if (N === 2) return [2];
    
    const isPrime = new Array(N + 1).fill(true);
    isPrime[0] = isPrime[1] = false;
    
    // Mark even numbers as not prime
    for (let i = 4; i <= N; i += 2) {
        isPrime[i] = false;
    }
    
    // Only check odd numbers
    for (let i = 3; i * i <= N; i += 2) {
        if (isPrime[i]) {
            for (let j = i * i; j <= N; j += 2 * i) {
                isPrime[j] = false;
            }
        }
    }
    
    return isPrime.reduce((primes, prime, i) => {
        if (prime) primes.push(i);
    
        return primes;
    }, []);
}