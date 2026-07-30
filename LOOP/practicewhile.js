//! write a java program to take user input and print each digit of the number one by one from right to left 

// let n  = 43705;
// while(n>0){
//   let digit = n%10;
//   console.log(digit);
//   n = Math.floor(n/10);
// }
//! Write a java program to take a user input and print each even digits of the number one by one

// let m = 43705;
// while(m>0){
//   let digit = m%10;
//   if(digit%2==0){
//     console.log(digit);
//   }
//   m = Math.floor(m/10);
// }

//! Write a java program to take a user input and print each odd digits of the number one by one

// let s = 43705;
// while(s>0){
//   let digit = s%10;
//   if(digit%2==1){
//     console.log(digit);
//   }
//   s= Math.floor(s/10);
// }

//!Write a java program to take a user input and print each digits of the number which are greater than or equals to 5 one by one.
// let p = 43705;
// while(p>0){
//   let digit = p%10;
//   if(digit>=5){
//     console.log(digit);
//   }
//   p = Math.floor(p/10);
// }

//!Write a java program to take a user input and print the biggest digit of the number.
// let t = 43705;
// let biggestDigit = 0;
// while(t>0){
//   let digit = t%10;
//   if(digit>biggestDigit){
//     biggestDigit = digit;
//   }
//   t = Math.floor(t/10);
// }
// console.log(biggestDigit);

//!Write a java program to take a user input and print the difference of biggest digit and smallest digit of the number.

let n = 42375;
let middigit = n%10;
let biggestDigit = middigit;
let smallestDigit = middigit;
while(n>0){
  let digit = n%10; 
  if(digit>biggestDigit){
    biggestDigit = digit;
  } 
  if(digit<smallestDigit){
    smallestDigit = digit;
  } 
  n = Math.floor(n/10);
} 
let difference = biggestDigit - smallestDigit;
console.log(difference);

//!Write a java program to take a user input and reverse the number.
let f = 3745;
let reversed = 0;
while(f>0){
  let digit = f%10;
  reversed = reversed * 10 + digit;
  f = Math.floor(f/10);
}
console.log(reversed);
