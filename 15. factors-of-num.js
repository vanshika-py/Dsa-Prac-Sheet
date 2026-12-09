

function findfactors(num){
for(let i = 1; i <= num; i++){
    if(num%i === 0){
        console.log("factors of a numbers are =", i)
    }
}
}
    findfactors(75)
