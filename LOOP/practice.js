//kth factor of n  1492 question no in leet code

let i = 1;
let n = 34;
let count = 0;
while (i <= n) {
  if (n % i == 0) {
    console.log(i);
    count++;
  }
  i++;
}
console.log("total factor are",count);
