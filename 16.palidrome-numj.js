// Reverse a number 


let num = "225"; 
let reversenum = "";


for(let i = num.length-1; i >= 0; i--){
     reversenum += num[i]
 
};

   console.log(reversenum);

   if(reversenum === num){
    console.log("Num s palindrome")
   } else{
    console.log("number is not palindrome")
   }