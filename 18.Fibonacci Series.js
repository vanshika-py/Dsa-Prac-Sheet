//Fibonacci series is the series in which each number is the sum of last 2 numbers before it stated from 0 , 1 //

// 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89

// 

let a = 0;

let b = 1; 

    console.log(b);
     console.log(a);

for(let i = 2; i < 10; i++){   /// iterate i = 2; i =3,4,5,6,7,8,9
    let c = a + b;            // 0+ 1 = 1 
    console.log(c);           // 1
    
    a = b;                  //1 + 1 = 2// c value will replaced in b and b value will replace in a // 1 + 2 = 3// 2+ 3 = 5// 3 + 5 = 8// 
    b = c;

}




















