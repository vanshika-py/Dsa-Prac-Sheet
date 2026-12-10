// GCD of 2 numbers 



let a = 4; 
let b = 8;


for(let i = 1; i <= a ; i++){
    if(a%i === 0 && b%i === 0){
        gcd = i
    }
}

console.log(gcd);