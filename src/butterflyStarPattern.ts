// Problem: Print a butterfly pattern of stars for a given size n.
// For n = 5:
// *        *
// **      **
// ***    ***
// ****  ****
// **********
// ****  ****
// ***    ***
// **      **
// *        *

export function butterflyPattern(n:number){
    const t= 2*n-1
    // console.log("t times",t)
    for(let row=1;row<=t;row++){
        let starRow= row<=n ? row:(t-row+1)
        // console.log("current row", starRow)
        // console.log("spaces", t-(2*starRow)+1)
       
         let currRow=("*").repeat(starRow)+(" "). repeat(t-(2*starRow)+1)+("*").repeat(starRow)
            // console.log(("*").repeat(starRow)+(" "). repeat(t-starRow)+("*").repeat(starRow)) 
       
        console.log(currRow)
    }

    
}
