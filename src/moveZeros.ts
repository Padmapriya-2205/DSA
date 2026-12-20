// Problem: Move all zeros in an array to the end while keeping the order of
// the non-zero numbers unchanged.
// Example: [0, 1, 0, 3, 12] becomes [1, 3, 12, 0, 0].

function moveZeros(arr: number[]): number[] {
    let i = 0;

    for (let j = 0; j < arr.length; j++) {

        if (arr[i] === 0 && arr[j] !== 0) {

            // Swap
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;

            i++;

        } else {

            if (arr[j] === 0) {
                continue;
            } else {
                i++;
            }
        }
    }

    return arr;
}


console.log(moveZeros( [0, 1, 0, 3, 12]));
