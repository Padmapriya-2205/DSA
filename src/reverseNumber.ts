// Problem: Reverse the digits of a positive integer using repeated remainder
// and division operations.

export function reverseNumber(n:number){
let reversed=0;
while(n>0){
    let last= n%10
    // console.log("current digit",last)
    // console.log(n)
    reversed= reversed*10+last;
    // console.log("reversed",reversed)
    n=Math.floor(n/10)
}
// console.log("reversed",reversed)
return reversed;
}
