function groupAnagrams(strs: string[]): string[][] {
 // we need to sort the string to use as a key in the map 
 // actual strings will be grouped and stored as a value 
 // after going through the original array we can extract the values and form it as new array
 let resultArray=[]
 if(strs.length==1) return [strs]
//  console.log(strs.length)


 let sortedKeyValues= new Map<string, string[]>() 
 for(let ele of strs){
    let key=ele.split("").sort().join("");
    let currValue=sortedKeyValues.get(key) ?? []
    currValue.push(ele)
    sortedKeyValues.set(key,currValue)
 }
 console.log("map", sortedKeyValues)
 for (const value of sortedKeyValues.values()) {
    console.log(value);
    resultArray.push(value)
}
return resultArray
};
// console.log(groupAnagrams(["eat","tea","tan","ate","nat","bat"]))
console.log(groupAnagrams([""]))
