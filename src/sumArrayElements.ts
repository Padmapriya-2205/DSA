// Problem: Find the sum of all numbers in an array.
// Example: [1, 2, 3, 5] -> 11.

export function sumArrayElements(arr: number[]): number {
    return arr.reduce((total, current) => total + current, 0);
}
