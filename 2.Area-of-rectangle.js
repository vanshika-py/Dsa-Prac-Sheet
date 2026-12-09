
function area(l,b){
    
    if(!Number.isFinite(l)|| !Number.isFinite(b)){
        return "Please Enter valid Number"
    } 

    return (l*b)
}

console.log(area(2,5));