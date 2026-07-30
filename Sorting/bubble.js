// let a = [30, 18, 15, 10];
// let n = a.length;
// for (let i = 0; i < n - 1; i++) {
//   for (let j = 0; j < n - 1 - i; j++) {
//     if (a[j] > a[j + 1]) {
//       let temp = a[j];
//       a[j] = a[j + 1];
//       a[j + 1] = temp;
//     }
//   }
// }
// console.log(a);

let b = [12, 34, 56, 73, 23, 10];
let c = b.length;
for (let i = 0; i < c - 1; i++) {
  for (let j = 0; j < c - i - 1; j++) {
    if (b[j] > b[j + 1]) {
      let temp = b[j];
      b[j] =b[j+1];
      b[j+1] = temp;
    }
  }
}
console.log(b);


