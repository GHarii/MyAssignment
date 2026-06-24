function reverseString(str) {
    let array = str.split("");
    let reversed = "";

    for (let index = array.length - 1; index >= 0; index--) {
        reversed = reversed + array[index];
    }

}

reverseString("palindrome")

function checkPalindrome(str) {
    let reversed = reverseString(str); 
      
    if (reversed === str) {
        console.log(str + " is a Palindrome");
    } else {
        console.log(str + " is Not a Palindrome");
    }
}

checkPalindrome("madam");      
checkPalindrome("racecar");    
checkPalindrome("Palindrome");  
checkPalindrome("hello");       