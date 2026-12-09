// we have to find the reverse of an array//

let arr = [50, 40, 30, 20, 10];
let newArr = [];

for(let i = arr.length-1; i >= 0; i--){
  newArr[newArr.length] = arr[i]
}
console.log(newArr);


console.log(arr);

