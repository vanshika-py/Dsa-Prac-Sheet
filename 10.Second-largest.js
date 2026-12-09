//Find the second largest distinct integer 

let arr = [2, 3, 4, 6, 1, 9];

let largest = arr[0]; 
let secondLargest = arr[1];

for(let i = 1; i < arr.length; i++){
    if(arr[i]> largest ){
    largest = arr[i]
    
    }

    for(let j = 1; j < arr.length; j++){
         if(secondLargest > arr[j] && largest>secondLargest)
              secondLargest = arr[j]
}

console.log(secondLargest)
}
    



