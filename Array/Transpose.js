function printMatrix(a){
  let rows = a.length;
  let cols =a[0];
  console.log("Rows",rows);
  console.log("cols",cols);
  for(let i =0;i<rows;i++){
    for(let j=0;j<cols;j++){
      console.log(a[i][j]);
      
      
    }
  }
  
  
}