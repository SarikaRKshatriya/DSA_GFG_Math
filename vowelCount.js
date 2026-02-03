// /*You are given a lowercase string s, determine the total number of distinct strings that can be formed using the following rules:

// Identify all unique vowels (a, e, i, o, u) present in the string.
// For each distinct vowel, choose exactly one of its occurrences from s. If a vowel appears multiple times, each occurrence represents a unique selection choice.
// Generate all possible permutations of the selected vowels. Each unique arrangement counts as a distinct string.
// Return the total number of such distinct strings.*/
// function countDistinctVowelStrings(s) {
//     const vowelSet = new Set(['a', 'e', 'i', 'o', 'u']);
//     const vowelCounts = {};
//     let totalVowels = 0;
    
//     // Count occurrences of each vowel
//     for (const char of s) {
//         if (vowelSet.has(char)) {
//             vowelCounts[char] = (vowelCounts[char] || 0) + 1;
//             totalVowels++;
//         }
//     }
    
//     // Calculate multinomial coefficient: totalVowels! / (product of each vowel's factorial)
//     let numerator = factorial(totalVowels);
//     let denominator = 1;
//     for (const count of Object.values(vowelCounts)) {
//         denominator *= factorial(count);
//     }
    
//     return numerator / denominator;
// }

// // Recursive factorial
// function factorial(n) {
//     if (n <= 1) return 1;
//     return n * factorial(n - 1);
// }

// // Example usage
console.log(vowelCount("aeiou")); // 120
console.log(vowelCount("aaa"));   // 3
console.log(vowelCount("aacidf"));  // 4

// Function to calculate factorial of a number
function fact(n) {
    let res = 1;
    // Calculate factorial using a loop
    for (let i = 1; i <= n; i++) {
        res *= i;
    }
    return res;
}

// Function to count distinct vowels
// and their frequencies
function vowelCount(s) {
    const freq = {};
    const vowels = "aeiou";
    
    // Count frequency of each vowel in the string
    for (const c of s) {
        if (vowels.includes(c)) {
            freq[c] = (freq[c] || 0) + 1;
        }
    }
    if (Object.keys(freq).length === 0) return 0;
    let choices = 1;
    
    // Calculate choices based on frequency of vowels
    for (const entry of Object.entries(freq)) {
        choices *= entry[1];
    }
    const dist = Object.keys(freq).length;
    
    // Calculate result as choices multiplied
    // by factorial of distinct vowels
    const res = choices * fact(dist);
    return res;
}

// Driver Code
// const s = "aaxyze";
// const result = vowelCount(s);
// console.log(result);