//square of each no 10
// let j = 1;
// while (j <= 10) {
//   console.log(j * j);
//   j++;
// } //output:-1,4,9,16,25,36,49,64,81,100

//All the perfect square value
// let x = 1;
// while (x * x <= 100) {
//   console.log(x * x);
//   x++;
// } //output:- 1,4,9,16,25,36,49,64,81,100

//print from 1 to 10
// let i = 1;
// while(i<=5){
//   console.log("Hii Js");
//   i++;
// }

//! print all number from 10 to 1

// let i =10;
// while(i>=1){
//   console.log(i);
//   i--;
// }

//! print square of each number from 1 to 100
// let i =1;
// while(i<=100){
//   console.log(i**2);
//   i++;
// }

//! print and count all the numbers from 1 to 100 which are perfect square.

// let i = 1;
// let count = 0;
// while(i*i<=100){
//   console.log(i*i);
//   count++;
//   i++;
// }
// console.log("Count of perfect squares from 1 to 100:", count);

//! print cube of each numbers from 1 to 100
// let i =1;
// while(i<=100){
//   console.log(i*3);
//   i++;
// }

//!print all the numbers from 1 to 100 which are perfect cube.
// let i =1;
// while(i*i*i<=100){
//   console.log(i*i*i);
//   i++;
// }

//! print and count all the numbers from 1 to 100 which are perfect cube.
// let i =1;
// let count =0;
// while(i*i*i<=100){
//   console.log(i*i*i);
//   count++;
//   i++;
// }
// console.log("Count of perfect cubes from 1 to 100:", count);

//! print all the even numbers from 1 to 100
// let i =1;
// while(i<=100){
//   if(i%2===0){
//     console.log(i);
//   }
//   i++;
// }

//! print all the odd numbers from 1 to 100
// let i =1;
// while(i<=100){
//   if(i%2===1){
//     console.log(i);
//   }
//   i++;
// }

//! print all the numbers from 1 to 100 which are divisible by 7.
// let i = 1;
// while(i<=100){
//   if(i%7===0){
//     console.log(i);

//   }
//   i++;
// }

//! print and count all the numbers from 1 to 100 which are divisible by 7.
// let i =1;
// let count = 0;
// while(i<=100){
//   if(i%7===0){
//     console.log(i);
//     count++;
//   }
//   i++;

// }
// console.log("count the number of divisible by 7 :",count);

//! print all the numbers from 1 to 100 which are divisible by 7 or ends with 7.
let i = 1;
while (i <= 100) {
  if (i % 7 ===0 ||i .toString().endsWith('7')) {
    console.log(i);
  }
  i++;
}
