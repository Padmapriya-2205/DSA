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

function butterfly(n:number){
const cols=2*n;
const rows= 2*n-1
for(let i=1;i<=rows;i++){

    let currRow=""
    let stars= i<=n? i : 2*n-i
    // console.log("star", stars)
    for(let j=1; j<=cols;j++){
        // console.log("current j", currJ)
        if(j<=stars|| j> cols-stars){
            currRow=currRow+"*"
        }
        else{
         currRow=currRow+" "
        }
    }
    // currRow=("*").repeat(i)+(" ").repeat(cols-2*i)+("*").repeat(i)
    console.log(currRow)
}
}