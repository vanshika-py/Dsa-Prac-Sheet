let arr = [13, 17, 23, 5, 6, 8];


//second smallest//

let snum= arr[0];

for(let i = 1; i < arr.length; i++){
    if(arr[i] < snum){
        snum = arr[i]
    };
}

let secondSmallest = Infinity;  //17


for(let j = 0; j < arr.length; j++){
    if(  arr[j] > snum && arr[j] < secondSmallest ){
    secondSmallest = arr[j]
};
}

console.log("Second Smallest num is=", secondSmallest);
console.log("Smallest num is =", snum);

