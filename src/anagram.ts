// Problem: Determine whether two strings are anagrams after removing whitespace.
// The solution counts characters from the first string, then decrements matching
// counts for characters in the second string.


// export function anagram(str1:string,str2:string){
    // const cleanString1=str1.replace(/\s/g,'').split("").sort().join("")
    // console.log(
    //    " cleaned string 1", cleanString1
    // )
    //     const cleanString2=str2.replace(/\s/g,'').split("").sort().join("")
    //     if(cleanString1===cleanString2){
    //         return true
    //     }
    //     else{
    //         return false
    //     }
// }
export function anagram(str1:string,str2:string){
const cleanString1=str1.replace(/\s/g,'')
    // console.log(
    //    " cleaned string 1", cleanString1
    // )
        const cleanString2=str2.replace(/\s/g,'')
    const tempMap= new Map<string, number>();
    for(let s of cleanString1){
        if(tempMap.has(s)){
            tempMap.set(s,tempMap.get(s)!+1);
        }
        else{
                        tempMap.set(s,1);
        }      
    }
     console.log(" current map", tempMap
        )


      for(let s of cleanString2){
        if(tempMap.has(s)){
            tempMap.set(s,tempMap.get(s)!-1);
            if(tempMap.get(s)==0){
                tempMap.delete(s)
            }
        }   
            
          
    }

    console.log("after going through map", tempMap)

    if(tempMap.size==0){
        return true;
    }
    else{
        return false
    }
}
