// Problem: Check whether a string reads the same from left to right and right
// to left by comparing matching characters from the beginning and end.

export function palindrome(str:string){
    let isPalindrome = false;
    let i=0,j=str.length-1
    while(i<j){
    if(str[i]!==str[j]){
        console.log("not palindrome")
        return isPalindrome;
    }
    i++;
    j--;
    }
    console.log("palindrome")
    isPalindrome = true;
    return isPalindrome;
}