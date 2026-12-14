// Problem: Print a left-aligned triangle of stars. The first row has one star,
// with one additional star on each following row.
// For five rows:
// *
// **
// ***
// ****
// *****

export function increasingStarTriangle(){
for (let i = 1; i <= 5; i++) {
    let row=""
    for(let j=1;j<=i;j++){
        row=row+"*"
    }
    console.log(row)
}
}
