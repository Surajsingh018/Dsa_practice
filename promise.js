// function sum(a, b) {
//   console.log(a + b);
// }

// function calculator(a, b, sumCallback) {
//   sumCallback(a, b);
// }
// calculator(1, 2, sum);

const getdata = (dataId, getNextdata) => {
  setTimeout(() => {
    console.log("data", dataId);
    if (getNextdata) {
      getNextdata();
    }
  }, 2000);
};
getdata(1, () => {
  getdata(2, () => {
    getdata(3);
  });
});
