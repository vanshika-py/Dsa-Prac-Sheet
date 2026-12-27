

// let arr = [5, 4, 8, 9, 3, 5, 2];
// let final = [];

// for(let i = 1; i < arr.length; i++){
//  if(arr[i] !== arr[i]){
//   arr[i] += final
//  }
// }

// console.log(final);


// let arr = [5,6,7,5,2];

// for(let i = 0; i < arr.length; i++){
//         arr[i]


//    for(let j = 1; j < arr.length; j++){
//          arr[i] !== arr[j]
//    }
     
// }



//remove duplicates In an array//

let arr = [4, 6, 5, 3, 4];
let newarr = [];


for(let i = 0; i <= arr.length-1; i++){
let isDuplicate = false;
for(let j = 0; j <= newarr.length-1; j++){
      if(arr[i] === newarr[j]){
            isDuplicate = true;
            break;
      }
}
  if(isDuplicate === false){
  newarr[newarr.length] = arr[i];
  }
}
console.log(newarr);






