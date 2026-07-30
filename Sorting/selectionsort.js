let a = [30, 18, 15, 10, 12];
let n = a.length;
for (let i = 0; i < n - 1; i++) {
  let minIndex = i;
  let minValue = a[i];
  for (let j = i + 1; j < n; j++) {
    if (a[j] < minValue) {
      minIndex = j;
      minValue = a[j];
    }
  }
  a[minIndex] = a[i];
  a[i] = minValue;
}
console.log(a);
