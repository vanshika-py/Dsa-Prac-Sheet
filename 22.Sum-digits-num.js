let num = "4321";

let sum = 0 ;


for(let i = 0; i < num.length; i++){
    sum = Number(num[i]) + sum
}

console.log(sum);