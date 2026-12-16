// count vowels and consonants 

function count(input : string){
const clearedString=input.replace(/[^a-zA-Z]/g,"").toLocaleLowerCase();
console.log("cleared string", clearedString
)
let vowels=0;
let consonants=0
for(let s of clearedString){
//    console.log("strin", s) 
   if (["a", "e", "i", "o", "u"].includes(s)) {
    vowels++;
}
else{
consonants++
}


}
return {
    vowels,
    consonants
}
}

console.log(count("hi Hellow wll wwwwwlLLLLLLLL"))
