// Problem: Reverse an array in place without creating another array.
// Example: [2, 4, 1, 5, 3] -> [3, 5, 1, 4, 2]

export function reverseArrayInPlace<T>(arr: T[]): T[] {
    let i = 0;
    let j = arr.length - 1;

    while (i < j) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        i++;
        j--;
    }

    return arr;
}
