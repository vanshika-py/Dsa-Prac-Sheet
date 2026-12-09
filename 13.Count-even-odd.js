
let arr = [ 5, 7, 9, 21, 34, 6, 25, 6];

let countofodd =  0;
let countofeven = 0;


for(let i = 0; i < arr.length; i++){
     
    if(arr[i]%2 === 0){
        countofeven++  
   } else{
     countofodd++
   }
}
   console.log(countofeven,  " = count of even");
   console.log(countofodd, " = count ofodd");
   

