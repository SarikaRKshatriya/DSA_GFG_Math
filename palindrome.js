function isPal(n) {
    let rev = 0;

    let temp = n;
    while (temp !== 0) {
        let ld = temp % 10;

        rev = rev * 10 + ld;

        temp = Math.floor(temp / 10);
    }

    return rev === n;
}

let number = 4554;
console.log(isPalindrome1(number)); // Output: false

function isPalindrome(num) {
    const str = Math.abs(num).toString();
    return str === str.split('').reverse().join('');
}

function isPalindrome(n) {

    // Convert the absolute value
    // of number to string
    let s = Math.abs(n).toString();
    let len = s.length;

    for (let i = 0; i < len / 2; i++) {

        // Comparing i th character from starting
        //  and len-i th character from end
        if (s[i] !== s[len - i - 1])
            return false;
    }
    return true;
}

function isPalindrome1(x) {
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;
  let reversed = 0;
  while (x > reversed) {
    reversed = reversed * 10 + x % 10;
    console.log(reversed);
    x = Math.floor(x / 10);
    console.log(x);
  }
  return x === reversed || Math.floor(x / 10) === reversed;
}