// Given an array of positive integers arr[]. You need to find the count of the special numbers in arr[].
// A number is said to be a special number if it is divisible by atleast one other element of arr[]. 

function countSpecial(arr) {
    const uniqueNums = Array.from(new Set(arr));
    let count = 0;
    
    // Check each element in the array
    for (let i = 0; i < arr.length; i++) {
        let isSpecial = false;
        
        // Check if divisible by any other unique number (including same value at different index)
        for (let j = 0; j < uniqueNums.length; j++) {
            if (uniqueNums[j] !== arr[i] && arr[i] % uniqueNums[j] === 0) {
                isSpecial = true;
                break;
            }
        }
        
        // If not found different divisor, check if there are duplicates of same value
        if (!isSpecial && uniqueNums.includes(arr[i])) {
            const sameValueCount = arr.filter(x => x === arr[i]).length;
            if (sameValueCount > 1) {
                isSpecial = true;
            }
        }
        
        if (isSpecial) count++;
    }
    
    return count;
}

// Example usage
const arr = [5, 2, 8, 9, 10, 6];
const arr1 =[2, 3, 4, 6, 8, 9];
const arr2=[2,8,3,2,3];
console.log(countSpecial(arr2)); // Output: 4

function cntSpecialNum(arr) {
    let freqMap = {};

    // Store the frequency of each element in the map
    for (let x of arr) {
        freqMap[x] = (freqMap[x] || 0) + 1;
    }

    let specialCount = 0;

    // Iterate through each element in the array
    for (let x of arr) {
        freqMap[x]--;  

        let isSpecial = false;

        //  Check all divisors of x
        for (let i = 1; i * i <= x; i++) {
            if (x % i === 0) {
                
                // Check if divisor i exists in the array
                // (other than current element)
                if ((freqMap[i] || 0) > 0) {
                    isSpecial = true;
                    break;
                }

                // Check the paired divisor x / i if it's different
                let div = x / i;
                if (div !== i && (freqMap[div] || 0) > 0) {
                    isSpecial = true;
                    break;
                }
            }
        }

        if (isSpecial) {
            specialCount++;
        }

        freqMap[x]++;  
    }

    return specialCount;
}

// Driver Code
let arr = [2, 3, 4, 6, 8, 9];
console.log(cntSpecialNum(arr));