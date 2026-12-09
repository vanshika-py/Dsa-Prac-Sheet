

 function findFactorial(num){
    let result = 1; 

    for(let i = 1; i <= num; i++){
        result*= i
    }
    return result
 }



let answer = findFactorial(6)
console.log(answer)
 