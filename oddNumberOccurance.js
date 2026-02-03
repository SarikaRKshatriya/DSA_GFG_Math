/*Number occurring odd number of times

comments
Given an array arr[] of positive integers. All numbers occur an even number of times except one number which occurs an odd number of times.
*/
function getOddOccurrence(arr) {
    let res = 0;

    for (let i = 0; i < arr.length; i++) {
        console.log(`Before processing ${arr[i]}, result is ${res}`);
        res ^= arr[i];
        console.log(`After processing ${arr[i]}, result is ${res}`);
    }

    return res;
}
let arr = [2, 3, 5, 4, 5, 2, 4, 3, 5, 2, 4, 4, 2];
console.log(getOddOccurrence(arr));