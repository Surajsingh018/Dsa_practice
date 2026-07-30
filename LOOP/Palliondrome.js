//! Write a java program to take a String input and check whether the given String is a palindrome String or not.

function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1; 
  while (left < right) {
    if (str[left] !== str[right]) {
      return false; 
    }   
    left++;
    right--;
  }   
  return true;
} 
let str = "madam";
let result = isPalindrome(str);
if (result) {
  console.log(str + " is a palindrome."); 
} else {
  console.log(str + " is not a palindrome."); 
} 