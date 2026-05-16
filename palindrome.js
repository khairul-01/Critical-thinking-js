
const isPalindrome = (str) => {
    const normalized = str.toLowerCase().replace(/[^a-z0-9]/g, "");

    const reversed = normalized.split("").reverse().join('')

    if(normalized === reversed) {
        return `This is palindrome`
    }

    console.log(normalized)
    return `This is not Palindrome`
}

// console.log(isPalindrome("A man, a plan, a canal: Panama"))

const isPalindromeTwoPointer = (str) => {
    const normalized = str.toLowerCase().replace(/[^a-z0-9]/g, "");

    let left = 0;
    let right = normalized.length - 1;

    while(left<right) {

        if(normalized[left] !== normalized[right]){
            return `No!, It's not Palindrome`
        }

        left++;
        right--;
    }
    return `Yes! It's Palindrome`
}

console.log(isPalindromeTwoPointer("A man, a plan, a canal: Panama"))