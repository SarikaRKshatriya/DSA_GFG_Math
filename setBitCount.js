/*
You are given a number n. Find the total count of set bits for all numbers from 1 to n (both inclusive).

Examples :

Input: n = 4
Output: 5
Explanation: For numbers from 1 to 4. for 1: 0 0 1 => 1 set bit, for 2: 0 1 0 => 1 set bit, for 3: 0 1 1 => 2 set bits, for 4: 1 0 0 => 1 set bit. Therefore, the total set bits are 5.*/
function countSetBitsUtil(n) {
    if (n <= 0) return 0;
    let x = Math.floor(Math.log2(n));
    let pow = 1 << x;  // 2^x
    return x * pow + (n - pow + 1) + countSetBitsUtil(n - pow);
}
console.log(countTotalSetBits(4)); // Output: 5

function countTotalSetBits(n) {
    if (n <= 0) return 0;
    
    let total = 0;
    let pos = 0;
    
    while ((1 << pos) <= n) {
        let p = 1 << pos;           // 2^pos
        let cycle = p << 1;         // 2^(pos+1)
        
        let full = Math.floor(n / cycle) * p;  // Full cycles contribution
        let rem = n % cycle;
        let extra = Math.max(0, rem - p + 1);  // Partial cycle
        
        total += full + extra;
        pos++;
    }
    return total;
}

