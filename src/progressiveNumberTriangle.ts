// Problem: Print consecutive numbers in a triangle. The first row contains
// one number; each following row contains one additional number.
// For five rows:
// 1
// 2 3
// 4 5 6
// 7 8 9 10
// 11 12 13 14 15

export function progressiveNumber(n:number){
let currNum=1;
for(let i=1;i<=n;i++){
    let row=""
    for(let j=1;j<=i;j++){
        row=row+currNum+" "
        currNum++;
    }
    console.log(row)
    ;
}
}
