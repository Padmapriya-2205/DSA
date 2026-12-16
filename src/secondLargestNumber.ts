// SECOND LARGEST NUMBER IN AN Array
const arr = [10, 20, 20, 5];
// arr.sort((a,b)=> a-b);
// console.log("after sorting", arr)
// console.log("second largest", arr[arr.length-2])

let largest=arr[0], secondLargest=-Infinity
for(let i=1;i<arr.length;i++){
    if(arr[i]>largest){
        secondLargest=largest
        largest=arr[i]
    }
    else{
        if(arr[i]>secondLargest && arr[i] < largest){
            secondLargest=arr[i]
        }
        else{
            continue;
        }

        continue
    }
}
console.log("current largest and secondlatgest", largest, secondLargest)
