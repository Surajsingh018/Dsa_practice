let data = [9, 55, 4, 41, 21, 56, 0, 10, 34, 11, 88];
for (let i = 0; i < data.length; i++) {
  // document.write(`Array ${i} is ${data[i]} <br>`)
  // console.log(`${data[i]}`);

  console.log(data[2]);
}
function getElement() {
  let el = document.getElementById("element").value;
  if (el < data.length && parseInt) {
    alert(data[el]);
  } else {
    alert("Enter a valid number");
  }
}
