// Problem: Find the sum of the digits in an integer.
// Example: 12345 -> 15.

export function sumOfDigits(num: number): number {
    if (!Number.isInteger(num)) {
        throw new RangeError("Input must be an integer.");
    }

    let remaining = Math.abs(num);
    let sum = 0;

    while (remaining > 0) {
        sum += remaining % 10;
        remaining = Math.floor(remaining / 10);
    }

    return sum;
}
