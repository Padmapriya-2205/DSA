// Problem: Print an n by n square with stars on its border and spaces inside.
// For n = 5:
// *****
// *   *
// *   *
// *   *
// *****

export function squareStars(n:number){
for(let i =1; i<=n;i++){
    let row=""
    for(let j=1;j<=n;j++){
        if((i==1 ) || (i==n)){
            row=row+"*"
        }
        else{
            if((j==1 || j==n)){
               row=row+"*"
            }
            row=row+" "
        }
    }
    console.log("row",row)
}
}
