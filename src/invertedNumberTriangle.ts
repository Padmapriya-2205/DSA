// Problem: Print rows from 1 through the current row limit. The first row has
// n digits, and each following row has one fewer digit.
// For n = 5:
// 12345
// 1234
// 123
// 12
// 1

export function invertedNumbers(n:number){
    for(let i=0; i<n;i++){
        let row=""
        for(let j=1;j<=n;j++){
            if(j<=(n-i)){
                row=row+j
            }
            else{
                row=row+" "
            }

         }
         console.log(row)
     }
}
