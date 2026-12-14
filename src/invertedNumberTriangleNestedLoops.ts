// Problem: Print a descending-width number triangle using nested loops. Each
// row starts at 1 and ends one number earlier than the previous row.
// The solution currently prints five rows:
// 12345
// 1234
// 123
// 12
// 1

export function invertedNumberTriangleNestedLoops(){
for (let i = 5; i>0; i--) {
    let row=""
    for(let j=1;j<=i;j++){
        row=row+j
    }
    console.log(row)
}
}
