let n = 15; 

if(typeof num !== "number" || !Number.isFinite(num)){
    return "INVALID NUM"
}
if(!Number.isInteger(num)){
    return "Please enter an integer"
}
function find(num){
    if(num%2 === 0){
      return "even"
    } else {
      return "odd"
}

console.log(find(14));

console.log(find(kjfir));

console.log(find(-14));
