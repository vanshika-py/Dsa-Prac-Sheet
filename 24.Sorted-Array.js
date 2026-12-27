//Check if the Array is Sorted//


let arr = [5,6,7,,9];
let isSorted = false;
for(let i = 0; i <  arr.length; i++){
   if(arr[0] > arr[i-1]){
     isSorted = true
   } else {
    isSorted = false
   }
};