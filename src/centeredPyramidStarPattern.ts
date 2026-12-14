// Problem: Print a centered pyramid of stars. Each row has one more star pair
// than the previous row, while leading spaces decrease.
// For five rows:
//     *
//    ***
//   *****
//  *******
// *********

export function printStars(n:number){
function calculatePrintSpaces(n:number,i:number){
    let space= (n-i);
    // let spacechuck=""
    // for(let s=1;s<=space;s++){
    //      spacechuck=spacechuck+" "
    // }
    const spaceChunk= (" ".repeat(space))
    // console.log("spaceChunk", spaceChunk)
    return spaceChunk;
}
function calculatePrintStars(n:number,i:number){
    let star= (i*2-1)
    // let starchuck=""
    // for(let s=1;s<=star;s++){
    //      starchuck=starchuck+"*"
    // }
         const startChunk= ("*".repeat(star))
    // console.log("startChunk", startChunk)
    return startChunk;
}

for(let i=1; i<=n;i++){
    const row=calculatePrintSpaces(n,i)+calculatePrintStars(n,i)+calculatePrintSpaces(n,i)
    console.log(row)
};
}
