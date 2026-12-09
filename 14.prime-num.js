

function checkprime(num){
    if(num <= 1){
        return "Not a prime num";
    }
for(let i = 2; i < num; i++){
    if(num%i === 0){
        return "Number is not a prime Number"
    }
}

        return "A Prime Number"

}

console.log(checkprime(173));