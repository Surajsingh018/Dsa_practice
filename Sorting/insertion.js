let a = [12, 15, 16, 10, 8, 14, 13];
let n = a.length;
for (let i = 1; i < n; i++) {
  let pivot = a[i];
  let j = i - 1;
  while (j >= 0 && a[j] > pivot) {
    a[j + 1] = a[j];
    j--;
  }
  a[j + 1] = pivot;
}
console.log(a);
